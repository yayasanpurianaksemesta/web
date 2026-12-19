import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { serve } from '@hono/node-server';
import { serveStatic } from '@hono/node-server/serve-static';
import { createApp, type SponsorshipBindings } from './app.ts';
import { getNodeBindings } from './node-bindings.ts';

const client = new URL('../dist/client/', import.meta.url);
const template = readFileSync(new URL('index.html', client), 'utf8');
const app = createApp({
  template,
  serveAssets: serveStatic<{ Bindings: SponsorshipBindings }>({
    root: fileURLToPath(client),
    precompressed: true,
  }),
});
const port = Number(process.env.PORT ?? 3000);

serve(
  { fetch: (request) => app.fetch(request, getNodeBindings()), port, hostname: '0.0.0.0' },
  ({ port }) => console.log(`Anak Kita Foundation listening on port ${port}`),
);
