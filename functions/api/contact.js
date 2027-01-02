const RESEND_API_URL = "https://api.resend.com/emails";
const TURNSTILE_VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const EXPECTED_TURNSTILE_ACTION = "turnstile-spin-v1";
const MAX_TURNSTILE_TOKEN_LENGTH = 2048;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_NAME_LENGTH = 200;
const MAX_EMAIL_LENGTH = 254;
const MIN_MESSAGE_LENGTH = 5;
const MAX_MESSAGE_LENGTH = 5000;
const ALLOWED_HOSTNAMES = new Set(["agprastyo.com", "www.agprastyo.com"]);

function isAllowedHostname(hostname, requestHostname) {
  if (!hostname) return false;
  const normalized = hostname.toLowerCase();
  if (requestHostname && normalized === requestHostname.toLowerCase()) return true;
  if (ALLOWED_HOSTNAMES.has(normalized)) return true;
  if (normalized.endsWith(".agprastyo-portfolio.pages.dev")) return true;
  return false;
}

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
    },
  });
}

function sanitizeHeaderValue(value) {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export async function onRequestPost(context) {
  const { request, env } = context;

  let requestHostname = "";
  try {
    requestHostname = new URL(request.url).hostname;
  } catch {
    requestHostname = "";
  }

  const originHeader = request.headers.get("Origin");
  if (originHeader) {
    let originHostname = "";
    try {
      originHostname = new URL(originHeader).hostname;
    } catch {
      return jsonResponse({ ok: false, error: "Forbidden origin." }, 403);
    }
    if (!isAllowedHostname(originHostname, requestHostname)) {
      return jsonResponse({ ok: false, error: "Forbidden origin." }, 403);
    }
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: "Invalid JSON payload." }, 400);
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return jsonResponse({ ok: false, error: "Invalid request body." }, 400);
  }

  // Silently accept honeypot submissions to avoid tipping off bots
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return jsonResponse({ ok: true, message: "Your message has been sent." }, 200);
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name) {
    return jsonResponse({ ok: false, error: "Name is required." }, 400);
  }
  if (name.length > MAX_NAME_LENGTH) {
    return jsonResponse(
      { ok: false, error: `Name must be ${MAX_NAME_LENGTH} characters or fewer.` },
      400
    );
  }

  if (!email) {
    return jsonResponse({ ok: false, error: "Email is required." }, 400);
  }
  if (email.length > MAX_EMAIL_LENGTH || !EMAIL_REGEX.test(email)) {
    return jsonResponse({ ok: false, error: "Please provide a valid email address." }, 400);
  }

  if (!message) {
    return jsonResponse({ ok: false, error: "Message is required." }, 400);
  }
  if (message.length < MIN_MESSAGE_LENGTH) {
    return jsonResponse(
      { ok: false, error: `Message must be at least ${MIN_MESSAGE_LENGTH} characters.` },
      400
    );
  }
  if (message.length > MAX_MESSAGE_LENGTH) {
    return jsonResponse(
      { ok: false, error: `Message must be ${MAX_MESSAGE_LENGTH} characters or fewer.` },
      400
    );
  }

  const rawToken =
    typeof body.turnstileToken === "string"
      ? body.turnstileToken
      : typeof body["cf-turnstile-response"] === "string"
        ? body["cf-turnstile-response"]
        : "";
  const turnstileToken = rawToken.trim();
  if (!turnstileToken || turnstileToken.length > MAX_TURNSTILE_TOKEN_LENGTH) {
    return jsonResponse({ ok: false, error: "Verification check is required." }, 400);
  }

  const turnstileSecret = env?.TURNSTILE_SECRET_KEY;
  const expectedHostnames = new Set(
    (typeof env?.TURNSTILE_HOSTNAMES === "string" ? env.TURNSTILE_HOSTNAMES : "")
      .split(",")
      .map((hostname) => hostname.trim())
      .filter(Boolean)
  );
  if (!turnstileSecret || expectedHostnames.size === 0) {
    return jsonResponse({ ok: false, error: "Verification service is not configured." }, 500);
  }

  const verifyParams = new URLSearchParams({
    secret: turnstileSecret,
    response: turnstileToken,
  });
  const remoteIp = request.headers.get("CF-Connecting-IP");
  if (remoteIp) {
    verifyParams.set("remoteip", remoteIp);
  }

  let verifyResponse;
  try {
    verifyResponse = await fetch(TURNSTILE_VERIFY_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      signal: AbortSignal.timeout(10_000),
      body: verifyParams,
    });
  } catch {
    return jsonResponse(
      { ok: false, error: "Verification failed. Please try again later." },
      502
    );
  }

  const verifyData = await verifyResponse.json().catch(() => null);
  if (
    !verifyResponse.ok ||
    !verifyData ||
    verifyData.success !== true ||
    verifyData.action !== EXPECTED_TURNSTILE_ACTION ||
    !expectedHostnames.has(verifyData.hostname)
  ) {
    return jsonResponse(
      { ok: false, error: "Verification failed. Please try again." },
      403
    );
  }
  if (
    verifyData.action !== undefined &&
    verifyData.action !== EXPECTED_TURNSTILE_ACTION
  ) {
    return jsonResponse(
      { ok: false, error: "Verification failed. Please try again." },
      403
    );
  }
  if (
    verifyData.hostname !== undefined &&
    !isAllowedHostname(verifyData.hostname, requestHostname)
  ) {
    return jsonResponse(
      { ok: false, error: "Verification failed. Please try again." },
      403
    );
  }

  const apiKey = env?.RESEND_API_KEY;
  if (!apiKey) {
    return jsonResponse({ ok: false, error: "Email service is not configured." }, 500);
  }

  const safeName = sanitizeHeaderValue(name);
  const safeEmail = sanitizeHeaderValue(email);

  let resendResponse;
  try {
    resendResponse = await fetch(RESEND_API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Portfolio Contact <me@agprastyo.com>",
        to: ["me@agprastyo.com"],
        reply_to: safeEmail,
        subject: `Portfolio contact from ${safeName}`,
        text: `Name: ${safeName}\nEmail: ${safeEmail}\n\nMessage:\n${message}`,
      }),
    });
  } catch {
    return jsonResponse(
      { ok: false, error: "Failed to send message. Please try again later." },
      502
    );
  }

  if (!resendResponse.ok) {
    return jsonResponse(
      { ok: false, error: "Failed to send message. Please try again later." },
      502
    );
  }

  return jsonResponse({ ok: true, message: "Your message has been sent." }, 200);
}
