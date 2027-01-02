const RESUME_URL =
  "https://assets.agprastyo.com/Agung_Prasetyo_Software_Engineer_Resume.pdf";
const RESUME_FILENAME = "Agung_Prasetyo_Software_Engineer_Resume.pdf";

function jsonResponse(payload, status) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

export async function onRequestGet() {
  let upstream;
  try {
    upstream = await fetch(RESUME_URL, {
      method: "GET",
      headers: { Accept: "application/pdf" },
      cf: {
        cacheEverything: true,
        cacheTtl: 3600,
      },
    });
  } catch {
    return jsonResponse(
      { ok: false, error: "Resume is temporarily unavailable." },
      502
    );
  }

  if (!upstream.ok || !upstream.body) {
    return jsonResponse(
      { ok: false, error: "Resume is temporarily unavailable." },
      502
    );
  }

  const headers = new Headers();
  headers.set("content-type", "application/pdf");
  headers.set(
    "content-disposition",
    `attachment; filename="${RESUME_FILENAME}"`
  );
  headers.set("cache-control", "public, max-age=3600");
  headers.set("x-content-type-options", "nosniff");

  const contentLength = upstream.headers.get("content-length");
  if (contentLength) headers.set("content-length", contentLength);

  return new Response(upstream.body, {
    status: 200,
    headers,
  });
}
