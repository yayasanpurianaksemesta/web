import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { glob } from 'node:fs/promises';
import { SITE_PAGES } from '../server/routes.ts';

const wrangler = spawn(process.execPath, [
  'node_modules/wrangler/bin/wrangler.js',
  'dev',
  '--local',
  '--ip', '127.0.0.1',
  '--port', '0',
  '--show-interactive-dev-session=false',
], { stdio: ['ignore', 'pipe', 'pipe'] });

const closed = once(wrangler, 'close');
let output = '';
let timeout;
try {
  const origin = await new Promise((resolve, reject) => {
    function read(chunk) {
      output = (output + chunk.toString()).slice(-16000);
      const ready = output.match(/Ready on (http:\/\/127\.0\.0\.1:\d+)/);
      if (ready) resolve(ready[1]);
    }

    wrangler.stdout.on('data', read);
    wrangler.stderr.on('data', read);
    timeout = setTimeout(() => reject(new Error('Timed out starting Wrangler')), 30000);
    closed.then(([code]) => reject(new Error(`Wrangler exited with status ${code}`)), reject);
  });
  clearTimeout(timeout);

  let clientScript;
  let clientStylesheet;
  for (const { path, lang, title } of SITE_PAGES) {
    const response = await fetch(origin + path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.doesNotMatch(html.trim(), /[\r\n]/, `Minified HTML for ${path}`);
    assert.ok(html.includes(`<html lang="${lang}"`), path);
    assert.ok(html.includes(`<title>${title.replaceAll('&', '&amp;')}</title>`), path);
    assert.match(html, /<meta name="description" content="[^"]+"/, path);
    clientScript ??= html.match(/<script[^>]*\bsrc="(\/assets\/[^"]+\.js)"/)?.[1];
    clientStylesheet ??= html.match(/<link[^>]*\bhref="(\/assets\/[^"]+\.css)"/)?.[1];
  }

  assert.ok(clientScript, 'Vite script is referenced by the Worker HTML response');
  const script = await fetch(origin + clientScript);
  assert.equal(script.status, 200);
  assert.match(script.headers.get('content-type') ?? '', /javascript/);
  assert.doesNotMatch(await script.text(), /\/\/[#@]\s*sourceMappingURL=/);

  assert.ok(clientStylesheet, 'Vite stylesheet is referenced by the Worker HTML response');
  const stylesheet = await fetch(origin + clientStylesheet);
  assert.equal(stylesheet.status, 200);
  assert.match(stylesheet.headers.get('content-type') ?? '', /text\/css/);
  assert.doesNotMatch((await stylesheet.text()).trim(), /[\r\n]/);

  for await (const file of glob('**/*.map', { cwd: 'dist/client' })) {
    assert.fail(`Build published a source map: ${file}`);
  }

  for await (const file of glob('**/*.svg', { cwd: 'public' })) {
    const path = `/${file.replaceAll('\\', '/')}`;
    const asset = await fetch(origin + path);
    assert.equal(asset.status, 200, path);
    const svg = await asset.text();
    assert.match(svg, /<svg\b/, path);
    assert.doesNotMatch(svg.trim(), /[\r\n]/, `Minified SVG for ${path}`);
  }

  const health = await fetch(origin + '/api/health');
  assert.equal(health.status, 200);
  assert.equal((await health.json()).totalPages, SITE_PAGES.length);
  const form = await fetch(origin + '/api/sponsorship', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ consent: false }),
  });
  assert.equal(form.status, 400);
  assert.equal((await form.json()).ok, false);

  const unknownPage = await fetch(origin + '/missing-page');
  assert.equal(unknownPage.status, 404);
  assert.match(unknownPage.headers.get('content-type') ?? '', /text\/html/);
  assert.doesNotMatch((await unknownPage.text()).trim(), /[\r\n]/);
  assert.equal((await fetch(origin + '/assets/missing.js')).status, 404);
  const unknownApi = await fetch(origin + '/api/missing');
  assert.equal(unknownApi.status, 404);
  assert.match(unknownApi.headers.get('content-type') ?? '', /application\/json/);

  console.log(`Verified ${SITE_PAGES.length} page routes, static assets, and the Hono API in Wrangler.`);
} catch (error) {
  console.error(output);
  throw error;
} finally {
  clearTimeout(timeout);
  wrangler.kill();
  await closed;
}
