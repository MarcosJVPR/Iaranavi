# IARANAVI

Website for IARANAVI, a Madrid-based luxury knitwear brand that tells stories from the Watunna, the oral tradition of the Ye'kwana people of the Venezuelan Amazon. The first piece, Huehanna, is a turtleneck in 150 numbered pieces.

## What's inside

- **Home** (`/`): full-screen pictures with a slow fade, the piece in both cuts and a looping watercolour film.
- **Huehanna** (`/huehanna`): product page with gallery, men/women cut, sizes, numbered-piece picker, presale countdown and a scroll unboxing sequence.
- **The legend** (`/leyenda`): a narrated watercolour film, with a version per language and screen orientation, followed by the story told as you scroll.
- **Ättä** (`/casa`): an interactive pop-up map of the Caura river with tap cards.
- English by default, Spanish when the browser is set to Spanish; the choice is remembered.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router) with React 19 and TypeScript (strict).
- Every page is prerendered as static HTML; interactive parts are client components.
- Images through `next/image`, fonts self-hosted through `next/font`.
- Deployed on Vercel (`vercel.json` pins the Next.js preset).

## Structure

```
src/
  app/                 routes; (site) holds the brand pages with header and footer
  components/
    chrome/            header, menu, loader, footer
    home/ product/ legend/ house/   page sections
    motion/            reveal, word-by-word text, kinetic titles, marquee
    viewer/            360° garment viewer in three.js, not published at the moment
  content/             films, map pins, product data and legal texts
  hooks/               in-view, scroll-pinned progress, countdown
  lib/                 language and site-wide state (React context)
public/media/          films and images
```

## Run locally

```
npm install
npm run dev
```

Then open http://localhost:3000. `npm run build`, `npm run lint` and `npm run typecheck` check the project.
