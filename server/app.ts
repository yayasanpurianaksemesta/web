import fs from 'node:fs';
import path from 'node:path';
import { Hono } from 'hono';
import { serveStatic } from '@hono/node-server/serve-static';
import { SITE_PAGES, getPageMeta, normalizePathname } from './routes.ts';

interface SponsorshipInquiry {
  id: string;
  name: string;
  contact: string;
  email: string;
  consent: boolean;
  submittedAt: string;
}

const sponsorshipInquiries: SponsorshipInquiry[] = [];

function escapeHtmlAttr(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

export function injectRouteMeta(html: string, pathname: string): string {
  const meta = getPageMeta(pathname);
  const lang = meta?.lang ?? 'en';
  const title = meta?.title ?? 'Anak Kita Foundation';
  const description =
    meta?.description ??
    'Anak Kita Foundation — Yayasan Puri Anak Semesta. Rescuing abandoned children and supporting desperate pregnant mothers in Indonesia.';

  return html
    .replace(/<html\s+lang="[^"]*"/i, `<html lang="${escapeHtmlAttr(lang)}"`)
    .replace(/<title>[^<]*<\/title>/i, `<title>${escapeHtmlAttr(title)}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${escapeHtmlAttr(description)}" />`,
    );
}

export function createApp() {
  const app = new Hono();

  // Health check endpoint
  app.get('/api/health', (c) => {
    return c.json({
      status: 'ok',
      service: 'anak-kita-foundation-web',
      totalPages: SITE_PAGES.length,
      timestamp: new Date().toISOString(),
    });
  });

  // Full site page directory API
  app.get('/api/pages', (c) => {
    return c.json({
      total: SITE_PAGES.length,
      pages: SITE_PAGES,
    });
  });

  // Partnership / sponsorship form endpoint (used by /ru/sponsorship)
  app.post('/api/sponsorship', async (c) => {
    try {
      const body = await c.req.json<{
        name?: string;
        contact?: string;
        email?: string;
        consent?: boolean;
      }>();

      const name = (body.name ?? '').trim();
      const contact = (body.contact ?? '').trim();
      const email = (body.email ?? '').trim();
      const consent = Boolean(body.consent);

      if (!name || !contact || !email) {
        return c.json(
          {
            ok: false,
            error: 'Пожалуйста, заполните все обязательные поля.',
          },
          400,
        );
      }

      if (!consent) {
        return c.json(
          {
            ok: false,
            error: 'Необходимо согласие на передачу данных.',
          },
          400,
        );
      }

      const inquiry: SponsorshipInquiry = {
        id: crypto.randomUUID(),
        name,
        contact,
        email,
        consent,
        submittedAt: new Date().toISOString(),
      };
      sponsorshipInquiries.push(inquiry);

      return c.json(
        {
          ok: true,
          id: inquiry.id,
          message: 'Благодарим за проявленный интерес. Мы свяжемся с вами в ближайшее время.',
        },
        201,
      );
    } catch {
      return c.json(
        {
          ok: false,
          error: 'Кажется, что-то пошло не так. Пожалуйста, заполните форму еще раз.',
        },
        400,
      );
    }
  });

  // Production static assets & SPA/SSR HTML delivery
  const clientDir = path.resolve(process.cwd(), 'dist/client');
  const isProd = process.env.NODE_ENV === 'production' || fs.existsSync(path.join(clientDir, 'index.html'));

  if (isProd && fs.existsSync(clientDir)) {
    app.use('/assets/*', serveStatic({ root: './dist/client' }));
    app.use('/media/*', serveStatic({ root: './dist/client' }));
    app.use('/vite.svg', serveStatic({ root: './dist/client' }));

    app.get('*', (c) => {
      const indexPath = path.join(clientDir, 'index.html');
      const template = fs.readFileSync(indexPath, 'utf-8');
      const reqPath = normalizePathname(c.req.path);
      const isKnownRoute = Boolean(getPageMeta(reqPath));
      const html = injectRouteMeta(template, reqPath);
      return c.html(html, isKnownRoute ? 200 : 404);
    });
  }

  return app;
}

export const app = createApp();
