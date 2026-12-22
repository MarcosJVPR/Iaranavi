# IARANAVI

Website for IARANAVI, a Madrid-based luxury knitwear brand that tells stories from the Watunna, the oral tradition of the Ye'kwana people of the Venezuelan Amazon. The first piece, Huehanna, is a turtleneck in 150 numbered pieces.

## What's inside

- **Home** (`/`): full-screen film hero with a sound toggle, kinetic titles and a scroll-driven zoom into the knit.
- **Huehanna** (`/huehanna`): product page with gallery, men/women cut, sizes, numbered-piece picker, presale countdown, waitlist form and a scroll unboxing sequence.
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
