# Anak Kita Foundation website

React and Vite render the English and Indonesian Foundation sites, the Russian sponsorship landing page, and three legacy donation URLs. Cloudflare Workers serves the site and runs the Hono API.

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Vite serves the site and sends API requests to Hono. To run the production server locally:

```sh
npm run build
npm start
```

The Hono server listens on port 3000 by default. Set `PORT` to change it.

## Cloudflare Workers with Wrangler

```sh
npm ci
npm run dev:worker
```

Wrangler serves the built React site from `dist/client` and runs the Hono API in the local Workers runtime. Run `npm run build` again after changing React files during a Worker session. Run `npm run build && npm run check:worker` to generate binding types, package the Worker with a dry run, and test the routes, static assets, and API locally.

## Sponsorship inquiries

Set `SPONSORSHIP_WEBHOOK_URL` to the HTTPS endpoint that receives sponsorship inquiries for the Foundation. Set `SPONSORSHIP_WEBHOOK_TOKEN` if the receiver requires bearer authentication.

- For Cloudflare, add these as Worker secrets. For local Wrangler development, use a gitignored `.dev.vars` file.
- For the local Node server, export the variables before starting it.

The receiver gets a JSON POST with `id`, `name`, `contact`, `email`, `consent`, and `submittedAt`. Return a 2xx response after accepting the inquiry. When delivery is unavailable, the visitor gets an error and can use the Foundation's email link.

## Deploy with Cloudflare Workers Builds

The Git-connected Worker is named `web`. In **Settings → Build**, use these settings:

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Root directory | Repository root |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |

For a manual deployment to the same Worker, use the authorized Cloudflare account and run `npm run build && npm run deploy:worker`. Before changing the target, compare its routes and settings with `wrangler.jsonc`.

## GitHub Actions

Pull requests and pushes to `main` run lint, unit tests, the Vite build, and the Wrangler typecheck, dry run, and runtime smoke test.

If GitHub Actions manages production deployments, disable automatic production deployments in Workers Builds and configure:

| GitHub setting | Value |
| --- | --- |
| Repository variable `CLOUDFLARE_ACCOUNT_ID` | ID of the Cloudflare account to deploy to |
| Repository variable `CLOUDFLARE_WORKER_NAME` | `web` |
| Secret `CLOUDFLARE_API_TOKEN` | Token scoped to the selected account with Workers Scripts Edit |

The deployment job uses the assets from the verified build.
