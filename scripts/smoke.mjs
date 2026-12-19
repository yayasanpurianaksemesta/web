import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import handler from '../.vercel/output/functions/site.func/index.mjs';
import { SITE_PAGES } from '../server/routes.ts';

const rules = JSON.parse(await readFile('.vercel/output/config.json', 'utf8'));
const fallback = rules.routes.find((rule) => rule.dest);
const server = createServer((request, response) => {
  const url = new URL(request.url, 'http://localhost');
  request.url = url.pathname.replace(new RegExp(`^${fallback.src}$`), fallback.dest);
  void handler(request, response);
});
server.listen(0, '127.0.0.1');
await once(server, 'listening');
delete process.env.SPONSORSHIP_WEBHOOK_URL;

try {
  const address = `http://127.0.0.1:${server.address().port}`;
  for (const { path, lang } of SITE_PAGES) {
    const response = await fetch(address + path);
    assert.equal(response.status, 200, path);
    assert.ok((await response.text()).includes(`<html lang="${lang}"`), path);
  }

  const health = await fetch(address + '/api/health');
  assert.equal(health.status, 200);
  assert.equal((await health.json()).totalPages, SITE_PAGES.length);
  const missing = await fetch(address + '/unknown-page');
  assert.equal(missing.status, 404);
  const form = await fetch(address + '/api/sponsorship', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'Test Partner',
      contact: '@test',
      email: 'test@example.org',
      consent: true,
    }),
  });
  assert.equal(form.status, 503);
  console.log(`Verified ${SITE_PAGES.length} page routes and the bundled Hono API.`);
} finally {
  server.close();
}
