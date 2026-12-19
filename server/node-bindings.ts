import type { SponsorshipBindings } from './app.ts';

export function getNodeBindings(): SponsorshipBindings {
  return {
    SPONSORSHIP_WEBHOOK_URL: process.env.SPONSORSHIP_WEBHOOK_URL,
    SPONSORSHIP_WEBHOOK_TOKEN: process.env.SPONSORSHIP_WEBHOOK_TOKEN,
  };
}
