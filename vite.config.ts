import { glob, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { getRequestListener } from '@hono/node-server';
import react from '@vitejs/plugin-react';
import { minify } from 'html-minifier-terser';
import { defineConfig, type Plugin } from 'vite';
import xmlFormat from 'xml-formatter';
import { createApp, injectRouteMeta } from './server/app.ts';
import { getNodeBindings } from './server/node-bindings.ts';

function honoDevMiddleware(): Plugin {
  const app = createApp();
  const api = getRequestListener((request) => app.fetch(request, getNodeBindings()));

  return {
    name: 'hono-dev-middleware',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (!/^\/api(?:\/|\?|$)/.test(req.url ?? '')) return next();
        void api(req, res).catch(next);
      });
    },
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        if (ctx.server) {
          const pathname = new URL(ctx.originalUrl ?? '/', 'http://localhost').pathname;
          return injectRouteMeta(html, pathname);
        }
        return html;
      },
    },
  };
}

function minifyPublicMarkup(): Plugin {
  return {
    name: 'minify-public-markup',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler: (html) => minify(html, {
        collapseWhitespace: true,
        removeComments: true,
        minifyCSS: true,
        minifyJS: true,
      }),
    },
    async writeBundle({ dir }) {
      if (!dir) return;

      for await (const file of glob('**/*.svg', { cwd: dir })) {
        const path = join(dir, file);
        const svg = await readFile(path, 'utf8');
        const compact = xmlFormat.minify(svg);
        if (compact.length < svg.length) await writeFile(path, compact);
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), honoDevMiddleware(), minifyPublicMarkup()],
  build: {
    outDir: 'dist/client',
    minify: 'esbuild',
    cssMinify: 'esbuild',
    sourcemap: false,
  },
});
