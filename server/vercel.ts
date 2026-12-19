import { readFileSync } from 'node:fs';
import { getRequestListener } from '@hono/node-server';
import { createApp } from './app.ts';
import { getNodeBindings } from './node-bindings.ts';

const template = readFileSync(new URL('index.html', import.meta.url), 'utf8');
const app = createApp({ template });

export default getRequestListener((request) => {
  const url = new URL(request.url);
  if (url.pathname !== '/site') return app.fetch(request, getNodeBindings());

  // Vercel may pass the rewritten URL to the function.
  const pathname = url.searchParams.get('__site_path') ?? '/site';
  url.pathname = pathname;
  url.searchParams.delete('__site_path');
  return app.fetch(new Request(url, request), getNodeBindings());
});
