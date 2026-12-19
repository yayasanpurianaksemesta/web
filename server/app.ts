import { Hono, type MiddlewareHandler } from 'hono';
import { bodyLimit } from 'hono/body-limit';
import { SITE_DESCRIPTION, SITE_PAGES, SITE_TITLE, getPageMeta } from './routes.ts';

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

export function injectRouteMeta(html: string, pathname: string): string {
  const meta = getPageMeta(pathname);

  return html
    .replace(/<html\s+lang="[^"]*"/i, () => `<html lang="${meta?.lang ?? 'en'}"`)
    .replace(/<title>[^<]*<\/title>/i, () => `<title>${escapeHtml(meta?.title ?? SITE_TITLE)}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      () => `<meta name="description" content="${escapeHtml(meta?.description ?? SITE_DESCRIPTION)}" />`,
    );
}

export function siteResponse(template: string, pathname: string): Response {
  return new Response(injectRouteMeta(template, pathname), {
    headers: { 'Content-Type': 'text/html; charset=UTF-8' },
    status: getPageMeta(pathname) ? 200 : 404,
  });
}

const invalidSubmission = 'Проверьте имя, контакт и адрес электронной почты.';
const deliveryUnavailable = 'Не удалось отправить заявку. Попробуйте снова или напишите нам по электронной почте.';

export interface SponsorshipBindings {
  SPONSORSHIP_WEBHOOK_URL?: string;
  SPONSORSHIP_WEBHOOK_TOKEN?: string;
}

interface AppOptions {
  template?: string;
  serveAssets?: MiddlewareHandler<{ Bindings: SponsorshipBindings }>;
}

function readField(body: Record<string, unknown>, key: string) {
  return typeof body[key] === 'string' ? body[key].trim() : '';
}

export function createApp({ template, serveAssets }: AppOptions = {}) {
  const app = new Hono<{ Bindings: SponsorshipBindings }>({ strict: false });

  app.get('/api/health', (c) => c.json({
    status: 'ok',
    service: 'anak-kita-foundation-web',
    totalPages: SITE_PAGES.length,
    timestamp: new Date().toISOString(),
  }));

  app.get('/api/pages', (c) => c.json({ total: SITE_PAGES.length, pages: SITE_PAGES }));

  app.post('/api/sponsorship', bodyLimit({
    maxSize: 4096,
    onError: (c) => c.json({ ok: false, error: invalidSubmission }, 413),
  }), async (c) => {
    let input: unknown;
    try {
      input = await c.req.json();
    } catch {
      return c.json({ ok: false, error: invalidSubmission }, 400);
    }
    if (!input || typeof input !== 'object' || Array.isArray(input)) {
      return c.json({ ok: false, error: invalidSubmission }, 400);
    }

    const body = input as Record<string, unknown>;
    const name = readField(body, 'name');
    const contact = readField(body, 'contact');
    const email = readField(body, 'email');
    if (!name || !contact || name.length > 256 || contact.length > 256 ||
        email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return c.json({ ok: false, error: invalidSubmission }, 400);
    }
    if (body.consent !== true) {
      return c.json({ ok: false, error: 'Необходимо согласие на передачу данных.' }, 400);
    }

    const webhook = c.env?.SPONSORSHIP_WEBHOOK_URL;
    if (!webhook) {
      return c.json({ ok: false, error: deliveryUnavailable }, 503);
    }

    const inquiry = {
      id: crypto.randomUUID(),
      name,
      contact,
      email,
      consent: true,
      submittedAt: new Date().toISOString(),
    };
    const headers = new Headers({ 'Content-Type': 'application/json' });
    const token = c.env?.SPONSORSHIP_WEBHOOK_TOKEN;
    if (token) headers.set('Authorization', `Bearer ${token}`);

    try {
      const destination = new URL(webhook);
      if (destination.protocol !== 'https:') {
        return c.json({ ok: false, error: deliveryUnavailable }, 503);
      }
      const response = await fetch(destination, {
        method: 'POST',
        headers,
        body: JSON.stringify(inquiry),
        redirect: 'error',
        signal: AbortSignal.timeout(5000),
      });
      if (!response.ok) {
        return c.json({ ok: false, error: deliveryUnavailable }, 502);
      }
    } catch {
      return c.json({ ok: false, error: deliveryUnavailable }, 502);
    }

    return c.json({
      ok: true,
      id: inquiry.id,
      message: 'Благодарим за проявленный интерес. Мы свяжемся с вами в ближайшее время.',
    }, 201);
  });

  app.on('ALL', ['/api', '/api/*'], (c) => c.json({ ok: false, error: 'Not found' }, 404));

  if (serveAssets) {
    app.use('/assets/*', serveAssets);
    app.use('/media/*', serveAssets);
  }
  app.all('/assets/*', (c) => c.notFound());
  app.all('/media/*', (c) => c.notFound());

  if (template) {
    app.get('*', (c) => siteResponse(template, c.req.path));
  }

  return app;
}
