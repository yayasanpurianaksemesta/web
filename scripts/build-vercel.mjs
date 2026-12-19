import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { build } from 'esbuild';

const output = '.vercel/output';
const staticDir = path.join(output, 'static');
const functionDir = path.join(output, 'functions/site.func');

await rm(output, { recursive: true, force: true });
await mkdir(staticDir, { recursive: true });
await mkdir(functionDir, { recursive: true });

await Promise.all([
  cp('dist/client/assets', path.join(staticDir, 'assets'), { recursive: true }),
  cp('dist/client/media', path.join(staticDir, 'media'), { recursive: true }),
  cp('dist/client/index.html', path.join(functionDir, 'index.html')),
  build({
    entryPoints: ['server/vercel.ts'],
    outfile: path.join(functionDir, 'index.mjs'),
    platform: 'node',
    target: 'node24',
    format: 'esm',
    bundle: true,
  }),
  writeFile(path.join(functionDir, '.vc-config.json'), JSON.stringify({
    runtime: 'nodejs24.x',
    handler: 'index.mjs',
    launcherType: 'Nodejs',
    supportsResponseStreaming: true,
  }, null, 2)),
  writeFile(path.join(output, 'config.json'), JSON.stringify({
    version: 3,
    routes: [
      { handle: 'filesystem' },
      { src: '/(.*)', dest: '/site?__site_path=/$1' },
    ],
  }, null, 2)),
]);
