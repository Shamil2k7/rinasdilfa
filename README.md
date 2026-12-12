# Rinas & Dilfa — Islamic Wedding Invitation

A Next.js App Router wedding invitation website for **Dilfa & Rinas** (`20 December 2026`), isolated under `/rinas-dilfa` for deployment on `https://www.weddinginvitelik.ink/rinas-dilfa`.

## Routes

- `/rinas-dilfa` — Rinas & Dilfa Nikkah Ceremony invitation
- `/` — Domain landing page

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000/rinas-dilfa`.

## Deploying to Vercel & Custom Domain

1. Import `https://github.com/Shamil2k7/rinasdilfa.git` into Vercel (Framework Preset: **Next.js**).
2. Deploy with default build settings (`npm run build`).
3. To serve at `https://www.weddinginvitelik.ink/rinas-dilfa`:
   - If this project hosts the domain directly: add `www.weddinginvitelik.ink` (and `weddinginvitelik.ink`) in **Project Settings → Domains** and configure your DNS records as instructed by Vercel.
   - If another Vercel project already owns `www.weddinginvitelik.ink`: add a rewrite in that primary project's `vercel.json` / `next.config` forwarding `/rinas-dilfa` and `/rinas-dilfa/:path*` to this Vercel deployment URL.

## Updating the Venue Map Link

Once the Google Maps URL for **HILL VIEW Convention Center** is confirmed, set `event.venueMapUrl` in `app/rinas-dilfa/data/invitationData.js`.
