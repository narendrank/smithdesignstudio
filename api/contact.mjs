import { env } from 'node:process';
import { Buffer } from 'node:buffer';
import { z } from 'zod';

const recipient = 'smithdesignstudiosds@gmail.com';
const schema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.email().max(254),
  topic: z.string().trim().min(1).max(120).regex(/^[^\r\n]+$/),
  message: z.string().trim().min(1).max(4000),
});

const attempts = new Map();

function reply(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(body));
}

export default async function contact(req, res, settings = env) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return reply(res, 405, { error: 'Method not allowed.' });
  }
  if (!/^application\/json(?:;|$)/i.test(req.headers['content-type'] ?? '')) {
    return reply(res, 415, { error: 'Expected a JSON message.' });
  }

  const key = settings.RESEND_API_KEY;
  const from = settings.CONTACT_FROM_EMAIL;
  if (!key || !from) {
    return reply(res, 503, { error: 'Online email is unavailable right now. Please contact us on WhatsApp.' });
  }

  let payload;
  try {
    if (req.body !== undefined) {
      const json = typeof req.body === 'string' ? req.body : JSON.stringify(req.body);
      if (Buffer.byteLength(json) > 24576) return reply(res, 413, { error: 'Message is too long.' });
      payload = JSON.parse(json);
    } else {
      let body = '';
      req.setEncoding('utf8');
      for await (const chunk of req.iterator({ destroyOnReturn: false })) {
        body += chunk;
        if (Buffer.byteLength(body) > 24576) return reply(res, 413, { error: 'Message is too long.' });
      }
      payload = JSON.parse(body);
    }
  } catch {
    return reply(res, 400, { error: 'The message could not be read.' });
  }

  const parsed = schema.safeParse(payload);
  if (!parsed.success) return reply(res, 400, { error: 'Check your contact details and message, then try again.' });

  const now = Date.now();
  for (const [address, entry] of attempts) {
    if (entry.until <= now) attempts.delete(address);
  }
  const address = req.socket.remoteAddress ?? 'unknown';
  const entry = attempts.get(address) ?? { count: 0, until: now + 60_000 };
  if (entry.count >= 5) return reply(res, 429, { error: 'Too many attempts. Please wait a minute and try again.' });
  entry.count++;
  attempts.set(address, entry);

  const { name, email, topic, message } = parsed.data;
  try {
    const sent = await globalThis.fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [recipient],
        reply_to: email,
        subject: `Studio enquiry: ${topic}`,
        text: `From: ${name} <${email}>\n\n${message}`,
      }),
      signal: globalThis.AbortSignal.timeout(10_000),
    });
    if (!sent.ok) return reply(res, 502, { error: 'We could not send your message. Try again or contact us on WhatsApp.' });
    return reply(res, 200, { ok: true });
  } catch {
    return reply(res, 502, { error: 'We could not confirm your message was sent. Please contact us on WhatsApp.' });
  }
}
