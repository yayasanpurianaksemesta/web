import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { app, injectRouteMeta } from './server/app.ts';

function honoDevMiddleware(): Plugin {
  return {
    name: 'hono-dev-middleware',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url?.startsWith('/api')) {
          return next();
        }
        try {
          const origin = `http://${req.headers.host || 'localhost:5173'}`;
          const url = new URL(req.url, origin);
          const headers = new Headers();
          for (const [k, v] of Object.entries(req.headers)) {
            if (typeof v === 'string') headers.set(k, v);
            else if (Array.isArray(v)) headers.set(k, v.join(', '));
          }

          let body: Buffer | undefined;
          if (req.method && !['GET', 'HEAD'].includes(req.method)) {
            const chunks: Buffer[] = [];
            for await (const chunk of req) {
              chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
            }
            body = Buffer.concat(chunks);
          }

          const webReq = new Request(url, {
            method: req.method,
            headers,
            body,
          });
          const webRes = await app.fetch(webReq);

          res.statusCode = webRes.status;
          webRes.headers.forEach((value, key) => {
            res.setHeader(key, value);
          });
          const buf = Buffer.from(await webRes.arrayBuffer());
          res.end(buf);
        } catch (err) {
          next(err);
        }
      });
    },
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        return injectRouteMeta(html, ctx.originalUrl ?? '/');
      },
    },
  };
}

export default defineConfig({
  plugins: [react(), honoDevMiddleware()],
  build: {
    outDir: 'dist/client',
    target: 'esnext',
  },
});
