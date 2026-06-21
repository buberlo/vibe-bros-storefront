# Vibe Bros Supply Co. — Storefront

> Merch for people who ship first and debug later.
> A parody print-on-demand label for internet tech archetypes.

This is the **mock storefront** for Vibe Bros Supply Co. — a real, navigable
Next.js app with a full catalog, cart, and checkout flow, but **no payment, no
fulfillment, and no backend**. Orders are hallucinated client-side and never
leave the browser. It is a demo / preview of the brand experience.

## What's inside

- **26 SKUs** across **7 tech-culture archetypes**: Vibe Coder, Senior Prompt
  Archaeologist, Kubernetes Goblin, AI Founder, LinkedIn Guru, Crypto
  Evangelist, Productivity Monk.
- **6 product types**: tees, hoodies, mugs, posters, sticker packs.
- Every product mockup is a **procedural SVG** generated from the product's
  archetype, slogan, and design style — no binary image assets.
- Cart with `localStorage` persistence, mock checkout with fake order
  confirmation.

## Routes

| Route             | Description                                                  |
| ----------------- | ------------------------------------------------------------ |
| `/`               | Hero, featured products, archetype showcase, manifesto CTA. |
| `/shop`           | Full catalog with archetype / type / drop filters.           |
| `/product/[slug]` | Product detail, variant picker, spec sheet, related pieces.  |
| `/cart`           | Cart review with quantity steppers and summary.              |
| `/checkout`       | Mock checkout form → fake order confirmation. No payment.    |
| `/archetypes`     | Lore for the seven tech archetypes.                          |
| `/about`          | Manifesto, parody & legal posture, mock shipping/returns, sizing, FAQ. |

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

Requires Node ≥ 20.

## Tech

- Next.js 15 (App Router) · React 19
- TypeScript (strict)
- No external dependencies beyond Next/React — the storefront is fully
  self-contained and works offline. No database, no Redis, no providers.

## Notes

- This is a **parody** merchandise label. The humor targets internet tech
  archetypes and situations, not real people, public figures, or protected
  groups. No real brand logos are copied. See `/about#legal` for the full
  posture.
- All designs are procedural SVG stand-ins for generated print artwork.
- The cart and checkout are simulated. No payment is processed and no order is
  placed.

---

Private project — all rights reserved.
