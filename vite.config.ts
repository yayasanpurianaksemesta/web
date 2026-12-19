import { getRequestListener } from '@hono/node-server';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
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

export default defineConfig({
  plugins: [react(), honoDevMiddleware()],
  build: {
    outDir: 'dist/client',
  },
});
