import assert from 'node:assert/strict';
import { test } from 'node:test';
import worker from '../api/contact-worker.mjs';

const contactUrl = 'https://studio.example/api/contact';
const configured = {
  RESEND_API_KEY: 'test-key',
  CONTACT_FROM_EMAIL: 'studio@example.com',
  CONTACT_LIMITER: { limit: async () => ({ success: true }) },
};

function submission(payload) {
  return new globalThis.Request(contactUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
}

test('rejects GET, oversized requests, invalid forms and missing configuration', async () => {
  const get = await worker.fetch(new globalThis.Request(contactUrl), configured);
  assert.equal(get.status, 405);
  assert.equal(get.headers.get('allow'), 'POST');
  assert.equal((await worker.fetch(submission({ message: 'x'.repeat(25_000) }), configured)).status, 413);
  assert.equal((await worker.fetch(submission({}), configured)).status, 400);
  assert.equal((await worker.fetch(submission({}), {})).status, 503);
});

test('stops rate-limited requests before delivering email', async () => {
  const response = await worker.fetch(submission({}), {
    ...configured,
    CONTACT_LIMITER: { limit: async () => ({ success: false }) },
  });
  assert.equal(response.status, 429);
});

test('sends only to the studio inbox and uses the visitor email for replies', async (context) => {
  const send = context.mock.method(globalThis, 'fetch', async () => new globalThis.Response(null, { status: 200 }));
  const response = await worker.fetch(submission({
    name: 'Test Visitor',
    email: 'visitor@example.com',
    topic: 'Studio visit',
    message: 'A local test, no real email.',
    to: 'ignored@example.com',
  }), configured);
  assert.deepEqual(await response.json(), { ok: true });
  const [url, request] = send.mock.calls[0].arguments;
  assert.equal(url, 'https://api.resend.com/emails');
  const email = JSON.parse(request.body);
  assert.deepEqual(email.to, ['smithdesignstudiosds@gmail.com']);
  assert.equal(email.reply_to, 'visitor@example.com');
});
