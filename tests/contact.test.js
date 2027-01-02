import { describe, it, afterEach } from "node:test";
import assert from "node:assert/strict";
import { onRequestPost } from "../functions/api/contact.js";

const originalFetch = globalThis.fetch;

afterEach(() => {
  globalThis.fetch = originalFetch;
});

function createRequest(body, raw = false, extraHeaders = {}) {
  return new Request("https://agprastyo.com/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...extraHeaders,
    },
    body: raw ? body : JSON.stringify(body),
  });
}

const VALID_PAYLOAD = {
  name: "Jane Doe",
  email: "jane@example.com",
  message: "Hello",
  turnstileToken: "valid-turnstile-token",
};

const VALID_ENV = {
  RESEND_API_KEY: "re_test_key",
  TURNSTILE_SECRET_KEY: "ts_test_secret",
  TURNSTILE_HOSTNAMES: "agprastyo.com",
};

describe("POST /api/contact", () => {
  it("returns 400 on invalid JSON", async () => {
    const res = await onRequestPost({
      request: createRequest("{bad-json", true),
      env: { RESEND_API_KEY: "test-key" },
    });

    assert.equal(res.status, 400);
    const data = await res.json();
    assert.equal(data.ok, false);
    assert.match(data.error, /invalid json/i);
  });

  it("returns 400 when required fields are missing or whitespace", async () => {
    const cases = [
      { name: "   ", email: "user@example.com", message: "Hello" },
      { name: "Agung", email: "", message: "Hello" },
      { name: "Agung", email: "user@example.com", message: "   " },
    ];

    for (const payload of cases) {
      const res = await onRequestPost({
        request: createRequest(payload),
        env: { RESEND_API_KEY: "test-key" },
      });
      assert.equal(res.status, 400);
      const data = await res.json();
      assert.equal(data.ok, false);
    }
  });

  it("returns 400 on invalid email format", async () => {
    const res = await onRequestPost({
      request: createRequest({
        name: "Agung",
        email: "not-an-email",
        message: "Hello there",
      }),
      env: { RESEND_API_KEY: "test-key" },
    });

    assert.equal(res.status, 400);
    const data = await res.json();
    assert.equal(data.ok, false);
    assert.match(data.error, /valid email/i);
  });

  it("silently returns 200 without calling Resend when honeypot is filled", async () => {
    let fetchCalled = false;
    globalThis.fetch = async () => {
      fetchCalled = true;
      return new Response("{}", { status: 200 });
    };

    const res = await onRequestPost({
      request: createRequest({
        name: "Bot",
        email: "bot@example.com",
        message: "Buy stuff",
        website: "https://spam.example.com",
      }),
      env: { RESEND_API_KEY: "test-key" },
    });

    assert.equal(res.status, 200);
    assert.equal(fetchCalled, false);
    const data = await res.json();
    assert.equal(data.ok, true);
  });

  it("returns 400 when turnstileToken is missing", async () => {
    let fetchCalled = false;
    globalThis.fetch = async () => {
      fetchCalled = true;
      return new Response("{}", { status: 200 });
    };

    const res = await onRequestPost({
      request: createRequest({
        name: "Agung",
        email: "visitor@example.com",
        message: "Hello!",
      }),
      env: VALID_ENV,
    });

    assert.equal(res.status, 400);
    assert.equal(fetchCalled, false);
    const data = await res.json();
    assert.equal(data.ok, false);
    assert.match(data.error, /verification/i);
  });

  it("returns 400 when turnstileToken exceeds 2048 characters", async () => {
    const res = await onRequestPost({
      request: createRequest({
        name: "Agung",
        email: "visitor@example.com",
        message: "Hello!",
        turnstileToken: "a".repeat(2049),
      }),
      env: VALID_ENV,
    });

    assert.equal(res.status, 400);
    const data = await res.json();
    assert.equal(data.ok, false);
    assert.match(data.error, /verification/i);
  });

  it("returns 500 when TURNSTILE_SECRET_KEY is not configured", async () => {
    const res = await onRequestPost({
      request: createRequest(VALID_PAYLOAD),
      env: { RESEND_API_KEY: "re_test_key", TURNSTILE_HOSTNAMES: "agprastyo.com" },
    });

    assert.equal(res.status, 500);
    const data = await res.json();
    assert.equal(data.ok, false);
    assert.match(data.error, /not configured/i);
  });

  it("returns 500 when TURNSTILE_HOSTNAMES is not configured", async () => {
    const res = await onRequestPost({
      request: createRequest(VALID_PAYLOAD),
      env: { RESEND_API_KEY: "re_test_key", TURNSTILE_SECRET_KEY: "ts_test_secret" },
    });

    assert.equal(res.status, 500);
    const data = await res.json();
    assert.equal(data.ok, false);
    assert.match(data.error, /not configured/i);
  });

  it("returns 403 without calling Resend when Turnstile siteverify fails", async () => {
    const calledUrls = [];
    globalThis.fetch = async (url) => {
      calledUrls.push(url);
      return new Response(
        JSON.stringify({ success: false, "error-codes": ["invalid-input-response"] }),
        {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }
      );
    };

    const res = await onRequestPost({
      request: createRequest(VALID_PAYLOAD, false, {
        "CF-Connecting-IP": "203.0.113.42",
      }),
      env: VALID_ENV,
    });

    assert.equal(res.status, 403);
    assert.deepEqual(calledUrls, [
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    ]);
    const data = await res.json();
    assert.equal(data.ok, false);
    assert.match(data.error, /verification failed/i);
  });

  it("returns 403 when Turnstile action or hostname does not match", async () => {
    for (const payload of [
      { success: true, action: "wrong-action", hostname: "agprastyo.com" },
      { success: true, action: "turnstile-spin-v1", hostname: "evil.example.com" },
    ]) {
      globalThis.fetch = async () =>
        new Response(JSON.stringify(payload), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });

      const res = await onRequestPost({
        request: createRequest(VALID_PAYLOAD),
        env: VALID_ENV,
      });

      assert.equal(res.status, 403);
      const data = await res.json();
      assert.equal(data.ok, false);
      assert.match(data.error, /verification failed/i);
    }
  });

  it("returns 500 when RESEND_API_KEY is not configured", async () => {
    globalThis.fetch = async (url) => {
      assert.equal(url, "https://challenges.cloudflare.com/turnstile/v0/siteverify");
      return new Response(
        JSON.stringify({
          success: true,
          action: "turnstile-spin-v1",
          hostname: "agprastyo.com",
        }),
        {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }
      );
    };

    const res = await onRequestPost({
      request: createRequest(VALID_PAYLOAD),
      env: {
        TURNSTILE_SECRET_KEY: "ts_test_secret",
        TURNSTILE_HOSTNAMES: "agprastyo.com",
      },
    });

    assert.equal(res.status, 500);
    const data = await res.json();
    assert.equal(data.ok, false);
    assert.match(data.error, /not configured/i);
  });

  it("verifies Turnstile token, sends email via Resend REST API, and returns 200 on success", async () => {
    const calls = [];

    globalThis.fetch = async (url, init) => {
      calls.push({ url, init });
      if (url === "https://challenges.cloudflare.com/turnstile/v0/siteverify") {
        return new Response(
          JSON.stringify({
            success: true,
            action: "turnstile-spin-v1",
            hostname: "agprastyo.com",
          }),
          {
            status: 200,
            headers: { "Content-Type": "application/json" },
          }
        );
      }
      return new Response(JSON.stringify({ id: "email_123" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    };

    const res = await onRequestPost({
      request: createRequest(
        {
          name: "  Jane Doe  ",
          email: "jane@example.com",
          message: "Let's collaborate on a Go backend project.",
          turnstileToken: "cf-token-abc",
        },
        false,
        { "CF-Connecting-IP": "198.51.100.10" }
      ),
      env: {
        RESEND_API_KEY: "re_test_secret",
        TURNSTILE_SECRET_KEY: "ts_test_secret",
        TURNSTILE_HOSTNAMES: "agprastyo.com",
      },
    });

    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.ok, true);

    assert.equal(calls.length, 2);

    const verifyCall = calls[0];
    assert.equal(
      verifyCall.url,
      "https://challenges.cloudflare.com/turnstile/v0/siteverify"
    );
    assert.equal(verifyCall.init.method, "POST");
    assert.equal(
      verifyCall.init.headers["Content-Type"],
      "application/x-www-form-urlencoded"
    );
    const verifyBody = Object.fromEntries(new URLSearchParams(verifyCall.init.body));
    assert.deepEqual(verifyBody, {
      secret: "ts_test_secret",
      response: "cf-token-abc",
      remoteip: "198.51.100.10",
    });

    const resendCall = calls[1];
    assert.equal(resendCall.url, "https://api.resend.com/emails");
    assert.equal(resendCall.init.method, "POST");
    assert.equal(resendCall.init.headers.Authorization, "Bearer re_test_secret");
    assert.equal(resendCall.init.headers["Content-Type"], "application/json");

    const sentBody = JSON.parse(resendCall.init.body);
    assert.equal(sentBody.from, "Portfolio Contact <me@agprastyo.com>");
    assert.deepEqual(sentBody.to, ["me@agprastyo.com"]);
    assert.equal(sentBody.reply_to, "jane@example.com");
    assert.equal(sentBody.subject, "Portfolio contact from Jane Doe");
    assert.match(sentBody.text, /Jane Doe/);
    assert.match(sentBody.text, /jane@example\.com/);
    assert.match(sentBody.text, /Let's collaborate on a Go backend project\./);
  });

  it("also accepts cf-turnstile-response as the Turnstile token field", async () => {
    const calls = [];
    globalThis.fetch = async (url, init) => {
      calls.push({ url, init });
      if (url === "https://challenges.cloudflare.com/turnstile/v0/siteverify") {
        return new Response(
          JSON.stringify({
            success: true,
            action: "turnstile-spin-v1",
            hostname: "agprastyo.com",
          }),
          { status: 200 }
        );
      }
      return new Response(JSON.stringify({ id: "email_456" }), { status: 200 });
    };

    const res = await onRequestPost({
      request: createRequest({
        name: "Jane Doe",
        email: "jane@example.com",
        message: "Hello",
        "cf-turnstile-response": "fallback-token-xyz",
      }),
      env: VALID_ENV,
    });

    assert.equal(res.status, 200);
    assert.equal(calls.length, 2);
    const verifyBody = new URLSearchParams(calls[0].init.body);
    assert.equal(verifyBody.get("response"), "fallback-token-xyz");
  });

  it("returns 502 when Resend API responds with an error", async () => {
    globalThis.fetch = async (url) => {
      if (url === "https://challenges.cloudflare.com/turnstile/v0/siteverify") {
        return new Response(
          JSON.stringify({
            success: true,
            action: "turnstile-spin-v1",
            hostname: "agprastyo.com",
          }),
          { status: 200 }
        );
      }
      return new Response(JSON.stringify({ message: "Unauthorized" }), { status: 401 });
    };

    const res = await onRequestPost({
      request: createRequest(VALID_PAYLOAD),
      env: {
        RESEND_API_KEY: "re_bad_key",
        TURNSTILE_SECRET_KEY: "ts_test_secret",
        TURNSTILE_HOSTNAMES: "agprastyo.com",
      },
    });

    assert.equal(res.status, 502);
    const data = await res.json();
    assert.equal(data.ok, false);
  });

  it("returns 502 when fetch throws a network error", async () => {
    globalThis.fetch = async () => {
      throw new Error("Network failure");
    };

    const res = await onRequestPost({
      request: createRequest(VALID_PAYLOAD),
      env: VALID_ENV,
    });

    assert.equal(res.status, 502);
    const data = await res.json();
    assert.equal(data.ok, false);
  });

  it("returns 403 when Origin header is not an allowed host", async () => {
    let fetchCalled = false;
    globalThis.fetch = async () => {
      fetchCalled = true;
      return new Response("{}", { status: 200 });
    };

    const res = await onRequestPost({
      request: createRequest(VALID_PAYLOAD, false, {
        Origin: "https://evil.example.com",
      }),
      env: VALID_ENV,
    });

    assert.equal(res.status, 403);
    assert.equal(fetchCalled, false);
    const data = await res.json();
    assert.equal(data.ok, false);
    assert.match(data.error, /origin/i);
  });

  it("returns 400 when message is shorter than 5 characters", async () => {
    const res = await onRequestPost({
      request: createRequest({
        ...VALID_PAYLOAD,
        message: "hi!",
      }),
      env: VALID_ENV,
    });

    assert.equal(res.status, 400);
    const data = await res.json();
    assert.equal(data.ok, false);
    assert.match(data.error, /at least 5 characters/i);
  });

  it("returns 403 when Turnstile action does not match", async () => {
    globalThis.fetch = async () =>
      new Response(
        JSON.stringify({
          success: true,
          action: "other-action",
          hostname: "agprastyo.com",
        }),
        { status: 200 }
      );

    const res = await onRequestPost({
      request: createRequest(VALID_PAYLOAD),
      env: VALID_ENV,
    });

    assert.equal(res.status, 403);
    const data = await res.json();
    assert.equal(data.ok, false);
  });

  it("returns 403 when Turnstile hostname does not match", async () => {
    globalThis.fetch = async () =>
      new Response(
        JSON.stringify({
          success: true,
          action: "turnstile-spin-v1",
          hostname: "attacker.example.com",
        }),
        { status: 200 }
      );

    const res = await onRequestPost({
      request: createRequest(VALID_PAYLOAD),
      env: VALID_ENV,
    });

    assert.equal(res.status, 403);
    const data = await res.json();
    assert.equal(data.ok, false);
  });

  it("allows matching Pages preview origin and Turnstile action/hostname", async () => {
    globalThis.fetch = async (url) => {
      if (url === "https://challenges.cloudflare.com/turnstile/v0/siteverify") {
        return new Response(
          JSON.stringify({
            success: true,
            action: "turnstile-spin-v1",
            hostname: "abc123.agprastyo-portfolio.pages.dev",
          }),
          { status: 200 }
        );
      }
      return new Response(JSON.stringify({ id: "email_preview" }), { status: 200 });
    };

    const res = await onRequestPost({
      request: createRequest(VALID_PAYLOAD, false, {
        Origin: "https://abc123.agprastyo-portfolio.pages.dev",
      }),
      env: {
        ...VALID_ENV,
        TURNSTILE_HOSTNAMES: "agprastyo.com,abc123.agprastyo-portfolio.pages.dev",
      },
    });

    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.ok, true);
  });
});
