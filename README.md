# IARANAVI

Website for IARANAVI, a Madrid-based luxury knitwear brand that tells stories from the Watunna, the oral tradition of the Ye'kwana people of the Venezuelan Amazon. The first piece, Huehanna, is a turtleneck in 150 numbered pieces.

## What's inside

- **Home**: full-screen film hero with a sound toggle, kinetic titles and a scroll-driven zoom into the knit.
- **Huehanna**: product page with gallery, men/women cut, sizes, numbered-piece picker, presale countdown and a scroll unboxing sequence.
- **3D viewer**: a 360° view of the garment built with three.js (`visor-360.html`).
- **The legend**: the Watunna story told in painted scenes as you scroll.
- **Ättä**: an interactive pop-up map of the Caura river with tap cards.
- English by default, Spanish when the browser is set to Spanish.

## Stack

Static HTML, CSS and vanilla JavaScript, no build step. Google Fonts and three.js from public CDNs. Deployed on Vercel.

## Run locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000.
