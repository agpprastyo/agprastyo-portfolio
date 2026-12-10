import { describe, it, afterEach } from "node:test";
import assert from "node:assert/strict";
import { onRequestPost } from "../functions/api/contact.js";

const originalFetch = globalThis.fetch;

afterEach(() => {
  globalThis.fetch = originalFetch;
});

function createRequest(body, raw = false) {
  return new Request("https://agprastyo.com/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: raw ? body : JSON.stringify(body),
  });
}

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

  it("returns 500 when RESEND_API_KEY is not configured", async () => {
    const res = await onRequestPost({
      request: createRequest({
        name: "Agung",
        email: "visitor@example.com",
        message: "Hello!",
      }),
      env: {},
    });

    assert.equal(res.status, 500);
    const data = await res.json();
    assert.equal(data.ok, false);
    assert.match(data.error, /not configured/i);
  });

  it("sends email via Resend REST API and returns 200 on success", async () => {
    let capturedUrl;
    let capturedInit;

    globalThis.fetch = async (url, init) => {
      capturedUrl = url;
      capturedInit = init;
      return new Response(JSON.stringify({ id: "email_123" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    };

    const res = await onRequestPost({
      request: createRequest({
        name: "  Jane Doe  ",
        email: "jane@example.com",
        message: "Let's collaborate on a Go backend project.",
      }),
      env: { RESEND_API_KEY: "re_test_secret" },
    });

    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.ok, true);

    assert.equal(capturedUrl, "https://api.resend.com/emails");
    assert.equal(capturedInit.method, "POST");
    assert.equal(capturedInit.headers.Authorization, "Bearer re_test_secret");
    assert.equal(capturedInit.headers["Content-Type"], "application/json");

    const sentBody = JSON.parse(capturedInit.body);
    assert.equal(sentBody.from, "Portfolio Contact <me@agprastyo.com>");
    assert.deepEqual(sentBody.to, ["me@agprastyo.com"]);
    assert.equal(sentBody.reply_to, "jane@example.com");
    assert.equal(sentBody.subject, "Portfolio contact from Jane Doe");
    assert.match(sentBody.text, /Jane Doe/);
    assert.match(sentBody.text, /jane@example\.com/);
    assert.match(sentBody.text, /Let's collaborate on a Go backend project\./);
  });

  it("returns 502 when Resend API responds with an error", async () => {
    globalThis.fetch = async () =>
      new Response(JSON.stringify({ message: "Unauthorized" }), { status: 401 });

    const res = await onRequestPost({
      request: createRequest({
        name: "Jane Doe",
        email: "jane@example.com",
        message: "Hello",
      }),
      env: { RESEND_API_KEY: "re_bad_key" },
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
      request: createRequest({
        name: "Jane Doe",
        email: "jane@example.com",
        message: "Hello",
      }),
      env: { RESEND_API_KEY: "re_test_key" },
    });

    assert.equal(res.status, 502);
    const data = await res.json();
    assert.equal(data.ok, false);
  });
});
