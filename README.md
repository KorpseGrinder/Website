# Envirya — Website

A modern redesign of the Envirya marketing site, built with **Next.js (App Router)**,
**Tailwind CSS**, and **Framer Motion**. It keeps Envirya's royal-indigo + green brand
identity while replacing the flat WordPress layout with depth, motion and stronger hierarchy.

> Content, contact details and imagery are **realistic placeholders** based on public
> research. Swap them for the official copy/assets when available.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Re-branding (exact colours & fonts)

All brand values are centralised. To drop in the exact envirya.in palette, edit **one place**:

- `app/globals.css` → the `:root` design-token block (`--indigo`, `--green`, `--ink`, …)
- mirror any token you rename/add in `tailwind.config.ts`

Fonts are self-hosted at build time via `next/font` in `app/layout.tsx`
(Sora for display, Inter for body).

## Editing content

Copy and structure are data-driven — edit these and pages update automatically:

- `lib/site.ts` — company info, navigation, contact details, headline stats
- `lib/solutions.ts` — the two verticals and every solution (title, tagline, summary, points)

## Structure

```
app/            layout + routes (/, /solutions, /about, /contact)
components/     Header, Footer, Hero, Reveal (scroll motion), SolutionCard, etc.
lib/            site + solutions data (single source of truth)
```

## Notes

- The contact form (`components/ContactForm.tsx`) is **front-end only** — client-side
  validation with a success state. Wire it to an email service / API to go live.
- Motion respects `prefers-reduced-motion`.
- The `[ΣN] ENVIRYA` logo (`components/Logo.tsx`) is a placeholder recreation — replace
  with the official asset.

## Deploy

Configured for **Vercel** (`vercel.json`). Connect the repo and deploy, or run
`vercel` from the project root.
