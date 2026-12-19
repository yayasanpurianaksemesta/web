import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { serve } from '@hono/node-server';
import { createApp } from './app.ts';

const client = new URL('../dist/client/', import.meta.url);
const template = readFileSync(new URL('index.html', client), 'utf8');
const app = createApp({ template, clientDir: fileURLToPath(client) });
const port = Number(process.env.PORT ?? 3000);

serve(
  { fetch: app.fetch, port, hostname: '0.0.0.0' },
  ({ port }) => console.log(`Anak Kita Foundation listening on port ${port}`),
);
