# IARANAVI

Website for IARANAVI, a Madrid-based luxury knitwear brand that tells stories from the Watunna, the oral tradition of the Ye'kwana people of the Venezuelan Amazon. The first piece, Huehanna, is a turtleneck in 150 numbered pieces.

## What's inside

- **Home** (`/`): full-screen film hero with a sound toggle, kinetic titles and a scroll-driven zoom into the knit.
- **Huehanna** (`/huehanna`): product page with gallery, men/women cut, sizes, numbered-piece picker, presale countdown and a scroll unboxing sequence.
- **3D viewer** (`/visor-360`, also embedded in the product page): a 360° procedural model of the garment built with three.js from the tech pack measurements.
- **The legend** (`/leyenda`): the Watunna story told in painted scenes as you scroll.
- **Ättä** (`/casa`): an interactive pop-up map of the Caura river with tap cards.
- English by default, Spanish when the browser is set to Spanish; the choice is remembered.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router) with React 19 and TypeScript (strict).
- Every page is prerendered as static HTML; interactive parts are client components.
- Images through `next/image`, fonts self-hosted through `next/font`.
- three.js for the 3D viewer, loaded only in the browser and only when the viewer is about to scroll into view.
- Deployed on Vercel (`vercel.json` pins the Next.js preset).

## Structure

```
src/
  app/                 routes; (site) holds the brand pages with header and footer
  components/
    chrome/            header, menu, loader, footer
    home/ product/ legend/ house/   page sections
    motion/            reveal, word-by-word text, kinetic titles, marquee
    viewer/            3D garment (geometry + baked knit maps), scene and React UI
  content/             films, map pins, product data and legal texts
  app/api/             waitlist, confirmation and keep-alive routes
  hooks/               in-view, scroll-pinned progress, countdown
  lib/                 language and site-wide state (React context)
public/media/          films and images
supabase/              waitlist table (SQL)
```

## Run locally

```
npm install
npm run dev
```

Then open http://localhost:3000. `npm run build`, `npm run lint` and `npm run typecheck` check the project.

## Waitlist

The product page can collect emails for the presale notice. The browser posts to `/api/waitlist`, which validates the address and consent, filters bots (hidden field, fill time, per-address throttle) and writes to a Supabase table with the server-side secret key. The table has row level security on and no policies, so it cannot be read or written with public keys. Repeated addresses are ignored. Each entry stores the consent text, language and a confirmation token for double opt-in (`/api/waitlist/confirm?token=…`), ready for when confirmation emails are sent.

Setup:

1. Create a Supabase project and run `supabase/waitlist.sql` in its SQL editor.
2. In Vercel, add the variables from `.env.example`: `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, `CRON_SECRET`, the four `LEGAL_` owner details (they publish `/privacidad`; sign-ups are refused without them), and `NEXT_PUBLIC_WAITLIST_OPEN=1` to show the form.
3. A daily Vercel Cron call to `/api/keepalive` keeps the free Supabase project active.

Without `NEXT_PUBLIC_WAITLIST_OPEN=1` the page keeps the "opens soon" line.
