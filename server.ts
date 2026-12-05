const port = Number(process.env.PORT ?? 8080);

const server = Bun.serve({
  port,
  fetch(req) {
    const { pathname } = new URL(req.url);
    if (pathname === "/health") {
      return Response.json({ ok: true });
    }
    if (pathname === "/") {
      return new Response("toy-ok", { headers: { "content-type": "text/plain" } });
    }
    return new Response("not found", { status: 404 });
  },
});

console.log(`toy server listening on ${server.port}`);
