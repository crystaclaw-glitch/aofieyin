// Jalan di Cloudflare. Token & chat ID diambil dari Variables and Secrets, jangan ditulis di sini.
const json = (ok, status = 200) => Response.json({ ok }, { status });

async function kirimUcapan(request, env) {
  if (request.method !== 'POST') return json(false, 405);
  const origin = request.headers.get('Origin');
  if (origin && origin !== new URL(request.url).origin) return json(false, 403);
  let d;
  try { d = await request.json(); } catch { return json(false, 400); }
  if (d?.website) return json(true); // jebakan bot spam
  const nama = String(d?.nama ?? '').trim().slice(0, 50) || 'tanpa nama';
  const pesan = String(d?.pesan ?? '').trim().slice(0, 1000);
  if (!pesan) return json(false, 400);
  if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) {
    console.log('TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID belum diisi');
    return json(false, 500);
  }
  const r = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT_ID, text: `🎄 Ucapan baru dari ${nama}\n\n${pesan}` }),
  });
  if (!r.ok) console.log('Telegram error', r.status, await r.text());
  return json(r.ok, r.ok ? 200 : 502);
}

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname === '/api/ucapan') return kirimUcapan(request, env);
    return env.ASSETS.fetch(request);
  },
};
