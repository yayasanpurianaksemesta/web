import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createApp, type SponsorshipBindings } from './app.ts';

const app = createApp();
const inquiry = { name: ' Test Partner ', contact: '@test', email: 'test@example.org', consent: true };

function submit(payload: unknown, bindings: SponsorshipBindings = {}) {
  return app.request('/api/sponsorship', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  }, bindings);
}

test('validates sponsorship fields, explicit consent and the payload size', async () => {
  for (const invalid of [
    null,
    { ...inquiry, email: 'invalid' },
    { ...inquiry, name: 123 },
    { ...inquiry, consent: 'true' },
  ]) {
    assert.equal((await submit(invalid)).status, 400);
  }
  assert.equal((await submit({ ...inquiry, name: 'x'.repeat(5000) })).status, 413);
});

test('returns an error when inquiry delivery is unconfigured or rejected', async (t) => {
  assert.equal((await submit(inquiry)).status, 503);

  t.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 500 }));
  assert.equal((await submit(inquiry, { SPONSORSHIP_WEBHOOK_URL: 'https://receiver.example.org/' })).status, 502);
});

test('acknowledges a sponsorship inquiry after the configured receiver accepts it', async (t) => {
  let received: Record<string, unknown> | undefined;
  const delivery = t.mock.method(globalThis, 'fetch', async (url: URL, options: RequestInit) => {
    assert.equal(url.href, 'https://receiver.example.org/');
    assert.equal(options.method, 'POST');
    assert.equal(new Headers(options.headers).get('authorization'), 'Bearer test-token');
    received = JSON.parse(String(options.body));
    return new Response(null, { status: 204 });
  });

  const response = await submit(inquiry, {
    SPONSORSHIP_WEBHOOK_URL: 'https://receiver.example.org/',
    SPONSORSHIP_WEBHOOK_TOKEN: 'test-token',
  });
  assert.equal(response.status, 201);
  const result = await response.json();
  assert.ok(result && typeof result === 'object' && 'id' in result && typeof result.id === 'string');
  assert.equal(delivery.mock.callCount(), 1);
  assert.deepEqual(received, {
    ...inquiry,
    name: 'Test Partner',
    id: result.id,
    submittedAt: received?.submittedAt,
  });
  assert.ok(received?.submittedAt);
});
