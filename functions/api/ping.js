export async function onRequest() {
  return Response.json({
    ok: true,
    platform: 'cloudflare-pages',
    message: 'pages function reachable',
    server_time: new Date().toISOString(),
  }, {
    headers: {
      'Cache-Control': 'no-store',
    },
  });
}
