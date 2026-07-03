export default function handler(request, response) {
  response.setHeader('Cache-Control', 'no-store');
  response.status(200).json({
    ok: true,
    platform: 'vercel',
    message: 'serverless api reachable',
    server_time: new Date().toISOString(),
    region: process.env.VERCEL_REGION || null,
  });
}
