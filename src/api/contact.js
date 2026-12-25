// POST /api/contact : checks Turnstile, then emails the message with Cloudflare Email Sending.
// Worker secrets (Settings > Variables and Secrets): CF_ACCOUNT_ID, CF_EMAIL_TOKEN, TURNSTILE_SECRET
const TO = 'jerome.couette@lunatik.dev';
const FROM = 'contact@lunatik.dev';

const reply = (status, ok) => Response.json({ ok }, { status });
const text = (v, max) => (typeof v === 'string' && v.trim().length <= max ? v.trim() : '');

export async function onRequestPost({ request, env }) {
  if (!env.CF_ACCOUNT_ID || !env.CF_EMAIL_TOKEN || !env.TURNSTILE_SECRET) {
    console.error('contact: missing environment variables');
    return reply(500, false);
  }
  let body;
  try { body = await request.json(); } catch { return reply(400, false); }

  const name = text(body?.name, 100).replace(/[\r\n]+/g, ' ');
  const email = text(body?.email, 200);
  const message = text(body?.message, 5000);
  const token = text(body?.token, 2048);
  if (!name || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email) || !message || !token) return reply(400, false);

  const form = new FormData();
  form.append('secret', env.TURNSTILE_SECRET);
  form.append('response', token);
  form.append('remoteip', request.headers.get('CF-Connecting-IP') || '');
  const check = await (await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form })).json();
  if (!check.success) return reply(403, false);

  const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${env.CF_ACCOUNT_ID}/email/sending/send`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.CF_EMAIL_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: FROM,
      to: TO,
      reply_to: email,
      subject: `lunatik.dev: message from ${name}`,
      text: `From: ${name} <${email}>\n\n${message}`,
    }),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.success || data.result?.permanent_bounces?.length) {
    console.error('contact: send failed', res.status, JSON.stringify(data?.errors ?? null));
    return reply(502, false);
  }
  return reply(200, true);
}
