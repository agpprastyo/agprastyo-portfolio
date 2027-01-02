import { describe, it, afterEach } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

import { onRequestGet } from "../functions/api/resume.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const readRepoFile = (relativePath) =>
  readFileSync(path.join(repoRoot, relativePath), "utf8");

const RESUME_URL =
  "https://assets.agprastyo.com/Agung_Prasetyo_Software_Engineer_Resume.pdf";
const RESUME_FILENAME = "Agung_Prasetyo_Software_Engineer_Resume.pdf";

const originalFetch = globalThis.fetch;

afterEach(() => {
  globalThis.fetch = originalFetch;
});

const callGet = () =>
  onRequestGet({
    request: new Request("https://agprastyo.com/api/resume", { method: "GET" }),
  });

describe("GET /api/resume", () => {
  it("proxies the unchanged R2 PDF with an attachment header", async () => {
    const pdfBytes = "%PDF-1.7\nresume payload\n%%EOF\n";
    const calls = [];

    globalThis.fetch = async (url, init) => {
      calls.push({ url, init });
      return new Response(pdfBytes, {
        status: 200,
        headers: {
          "content-type": "application/pdf",
          "content-length": String(Buffer.byteLength(pdfBytes)),
        },
      });
    };

    const res = await callGet();

    assert.equal(calls.length, 1);
    assert.equal(String(calls[0].url), RESUME_URL);
    assert.equal(calls[0].init.method, "GET");
    assert.equal(calls[0].init.cf.cacheEverything, true);
    assert.equal(calls[0].init.cf.cacheTtl, 3600);

    assert.equal(res.status, 200);
    assert.equal(res.headers.get("content-type"), "application/pdf");
    assert.equal(
      res.headers.get("content-disposition"),
      `attachment; filename="${RESUME_FILENAME}"`
    );
    assert.equal(res.headers.get("cache-control"), "public, max-age=3600");
    assert.equal(res.headers.get("x-content-type-options"), "nosniff");
    assert.equal(
      res.headers.get("content-length"),
      String(Buffer.byteLength(pdfBytes))
    );
    assert.equal(await res.text(), pdfBytes);
  });

  it("omits Content-Length when upstream does not send one", async () => {
    globalThis.fetch = async () =>
      new Response("%PDF-1.4\nbody", { status: 200 });

    const res = await callGet();

    assert.equal(res.status, 200);
    assert.equal(res.headers.get("content-length"), null);
    assert.equal(await res.text(), "%PDF-1.4\nbody");
  });

  it("returns 502 without attachment headers when R2 responds with an error", async () => {
    globalThis.fetch = async () => new Response("missing", { status: 404 });

    const res = await callGet();

    assert.equal(res.status, 502);
    assert.equal(res.headers.get("content-disposition"), null);
    assert.equal(res.headers.get("content-type"), "application/json; charset=utf-8");
    const data = await res.json();
    assert.equal(data.ok, false);
    assert.match(data.error, /temporarily unavailable/i);
  });

  it("returns 502 when the upstream fetch throws", async () => {
    globalThis.fetch = async () => {
      throw new Error("network down");
    };

    const res = await callGet();

    assert.equal(res.status, 502);
    const data = await res.json();
    assert.equal(data.ok, false);
  });

  it("is routed to Pages Functions without a JSON override for /api/resume", () => {
    const routes = JSON.parse(readRepoFile("public/_routes.json"));
    assert.ok(routes.include.includes("/api/*"));

    const headers = readRepoFile("public/_headers");
    assert.doesNotMatch(
      headers,
      /^\/api\/\*\s*$[\s\S]*?Content-Type:\s*application\/json/im,
      "a blanket /api/* JSON Content-Type would break the PDF response"
    );
    assert.doesNotMatch(headers, /\/api\/resume[\s\S]*?Content-Type:\s*application\/json/i);
  });
});
