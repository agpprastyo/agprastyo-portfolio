export async function onRequestGet() {
  return new Response(
    JSON.stringify({
      status: "ok",
      message: "pong",
      engineer: "Agung Prasetyo",
      role: "Backend Engineer",
      focus: ["Go", "Node.js", "Kubernetes", "PostgreSQL"],
      uptime: "99.9%",
      timestamp: new Date().toISOString()
    }, null, 2),
    {
      headers: {
        "content-type": "application/json; charset=utf-8",
        "access-control-allow-origin": "*"
      }
    }
  );
}
