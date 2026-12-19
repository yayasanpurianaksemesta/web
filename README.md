# Anak Kita Foundation website

React and Vite render the English and Indonesian Foundation sites, the Russian sponsorship landing page, and three legacy donation URLs. Hono serves the production site and the API.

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
- For Vercel, use the project environment. For the local Node server, export the variables before starting it.

The receiver gets a JSON POST with `id`, `name`, `contact`, `email`, `consent`, and `submittedAt`. Return a 2xx response after accepting the inquiry. When delivery is unavailable, the visitor gets an error and can use the Foundation's email link.

## GitHub Actions

Pull requests and pushes to `main` run lint and tests, verify the Vercel bundle, and test the Worker with Wrangler. Each deployment job uses the verified build and requires its own configuration.

### Cloudflare Workers

Set these GitHub settings to deploy from `main`:

| GitHub setting | Value |
| --- | --- |
| Repository variable `CLOUDFLARE_ACCOUNT_ID` | ID of the Cloudflare account to deploy to |
| Repository variable `CLOUDFLARE_WORKER_NAME` | Name of the Worker to deploy |
| Secret `CLOUDFLARE_API_TOKEN` | Token scoped to the selected account with Workers Scripts Edit |

Before deploying to an existing Worker, compare its current routes and settings with `wrangler.jsonc`. Manage any custom domain or routes through the configuration you use for that Worker. The repository's fallback name for local development is `yayasan-puri-anak-semesta-web`.

### Vercel

Set these GitHub settings to deploy from `main`:

| GitHub setting | Value |
| --- | --- |
| Repository variable `VERCEL_ORG_ID` | Vercel team or account ID |
| Repository variable `VERCEL_PROJECT_ID` | Vercel project ID |
| Secret `VERCEL_TOKEN` | Token with permission to deploy the project |

Run `npm run build:vercel` to generate the same artifact locally. Set the production Node.js runtime to 24.x. If the Vercel project also deploys automatically from Git, disable its automatic production deployment when GitHub Actions takes over.
