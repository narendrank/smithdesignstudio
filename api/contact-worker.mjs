import { z } from 'zod';

const recipient = 'smithdesignstudiosds@gmail.com';
const maxBodyBytes = 24_576;
const schema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.email().max(254),
  topic: z.string().trim().min(1).max(120).regex(/^[^\r\n]+$/),
  message: z.string().trim().min(1).max(4000),
});

function reply(status, body, headers) {
  return globalThis.Response.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store', ...headers },
  });
}

export default {
  async fetch(request, env) {
    const path = new globalThis.URL(request.url).pathname;
    if (path !== '/api/contact') return reply(404, { error: 'Not found.' });
    if (request.method !== 'POST') {
      return reply(405, { error: 'Method not allowed.' }, { Allow: 'POST' });
    }
    if (!/^application\/json(?:;|$)/i.test(request.headers.get('Content-Type') ?? '')) {
      return reply(415, { error: 'Expected a JSON message.' });
    }
    const { RESEND_API_KEY: key, CONTACT_FROM_EMAIL: from } = env;
    if (!key || !from) {
      return reply(503, { error: 'Online email is unavailable right now. Please contact us on WhatsApp.' });
    }
    const { success } = await env.CONTACT_LIMITER.limit({
      key: request.headers.get('CF-Connecting-IP') ?? 'unknown',
    });
    if (!success) return reply(429, { error: 'Too many attempts. Please try again in a minute.' });

    if (!request.body) return reply(400, { error: 'A message is required.' });
    const reader = request.body.getReader();
    const decoder = new globalThis.TextDecoder();
    let body = '';
    let bytes = 0;
    let payload;
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        bytes += value.byteLength;
        if (bytes > maxBodyBytes) {
          await reader.cancel();
          return reply(413, { error: 'Message is too long.' });
        }
        body += decoder.decode(value, { stream: true });
      }
      payload = JSON.parse(body + decoder.decode());
    } catch {
      return reply(400, { error: 'The message could not be read.' });
    } finally {
      reader.releaseLock();
    }

    const parsed = schema.safeParse(payload);
    if (!parsed.success) return reply(400, { error: 'Check your contact details and message, then try again.' });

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
      if (sent.ok) return reply(200, { ok: true });
    } catch {
      return reply(502, { error: 'We could not confirm your message was sent. Please contact us on WhatsApp.' });
    }
    return reply(502, { error: 'We could not send your message. Try again or contact us on WhatsApp.' });
  },
};
