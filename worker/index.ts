import { Hono } from 'hono';
import { createApp, siteResponse, type SponsorshipBindings } from '../server/app.ts';

const app = new Hono<{ Bindings: Env & SponsorshipBindings }>({ strict: false });
app.route('/', createApp());

app.get('*', async (c) => {
  const asset = await c.env.ASSETS.fetch(new URL('/index.html', c.req.url));
  if (!asset.ok) return c.text('Site temporarily unavailable', 503);
  return siteResponse(await asset.text(), c.req.path);
});

export default { fetch: app.fetch } satisfies ExportedHandler<Env & SponsorshipBindings>;
