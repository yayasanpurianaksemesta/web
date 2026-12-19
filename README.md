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

## Sponsorship inquiries

Set `SPONSORSHIP_WEBHOOK_URL` to the HTTPS endpoint that receives sponsorship inquiries for the Foundation. Set `SPONSORSHIP_WEBHOOK_TOKEN` if the receiver requires bearer authentication. On Vercel, configure both in the project environment. For local use, export the variables before starting the server.

The receiver gets a JSON POST with `id`, `name`, `contact`, `email`, `consent`, and `submittedAt`. Return a 2xx response after accepting the inquiry. When delivery is unavailable, the visitor gets an error and can use the Foundation's email link.

## GitHub Actions and Vercel

The workflow runs lint, tests, and a route check against the bundled production function. Pull requests and pushes to `main` produce a Vercel build artifact. Production deployment uses the verified artifact on `main` when the repository has these settings:

| GitHub setting | Value |
| --- | --- |
| Repository variable `VERCEL_ORG_ID` | Vercel team or account ID |
| Repository variable `VERCEL_PROJECT_ID` | Vercel project ID |
| Secret `VERCEL_TOKEN` | Token with permission to deploy the project |

Run `npm run build:vercel` to generate the same artifact locally. Set the production Node.js runtime to 24.x. If the Vercel project also deploys automatically from Git, disable its automatic production deployment when GitHub Actions takes over.
