# Kerala Fashion — Frontend

React + Vite app for the Kerala Fashion store. Run everything in this document from inside
`frontend/`, not the repo root.

Project docs live in [`../docs/`](../docs/) and are the source of truth:

| Doc | What it governs |
| --- | --- |
| [`kerala-fashion-PRD.md`](../docs/kerala-fashion-PRD.md) | Scope, site structure, page requirements |
| [`kerala-fashion-implementation-plan.md`](../docs/kerala-fashion-implementation-plan.md) | Phase order and what's in/out of each phase |
| [`kerala-fashion-design-doc.md`](../docs/kerala-fashion-design-doc.md) | Colour, type, spacing, components, motion, accessibility |

## Stack

| Layer | Choice |
| --- | --- |
| Framework | React 19 + Vite 8 (JavaScript, not TypeScript) |
| Routing | React Router 7 (`react-router-dom`) |
| Styling | Tailwind CSS 4 (CSS-first `@theme` config) |
| Fonts | Fraunces + Manrope, self-hosted via Fontsource |
| Tooling | ESLint 10 (flat config) + Prettier 3 |

## Getting started

```bash
cd frontend
npm install
npm run dev
```

### Scripts

| Script | Does |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | ESLint over the frontend |
| `npm run lint:fix` | ESLint with `--fix` |
| `npm run format` | Prettier write (includes Tailwind class sorting) |
| `npm run format:check` | Prettier check, for CI |

## Structure

```
frontend/
  index.html
  vite.config.js       Vite root is frontend/, `@` alias -> frontend/src
  jsconfig.json        matching alias for editor go-to-definition
  eslint.config.js     ESLint flat config
  .prettierrc.json     Prettier config (incl. Tailwind class sorting)
  src/
    assets/            derived logo variants — see ../README.md "Brand assets"
    components/
      layout/          Navbar, RootLayout
      PagePlaceholder  temporary stub-route body (Phase 0 only)
    pages/             one file per route, profile/ holds the nested sub-routes
    routes/paths.js    single source of truth for every route path
    styles/theme.css   design tokens — transcribed from the design doc
    index.css          Tailwind entry, font imports, base layer
```

Imports use the `@/` alias for `src/` (configured in `vite.config.js` and `jsconfig.json`).

## Design tokens

All tokens live in [`src/styles/theme.css`](src/styles/theme.css) and are transcribed from the
design doc. Change the doc first, then the file.

**Colour** — the entire brand palette is eight tokens. Tailwind's default palette is still present
but should not be used in app code.

| Token | Hex | Utilities |
| --- | --- | --- |
| `bg` | `#F8F5F0` | `bg-bg` |
| `ink` | `#2B2B2B` | `text-ink`, `bg-ink` |
| `gold` | `#B8986A` | `bg-gold`, `border-gold`, `decoration-gold` |
| `sand` | `#D8C6AF` | `bg-sand`, `border-sand` |
| `muted` | `#6B6B6B` | `text-muted` |
| `ivory` | `#EFE7DC` | `bg-ivory` |
| `gold-light` | `#D4B896` | `hover:bg-gold-light` |
| `cream-on-dark` | `#F8F5F0` | `text-cream-on-dark` |

The doc's `--kf-*` variable names are also aliased on `:root` for hand-written CSS.

**Two hard rules from the design doc, worth repeating:**

- Gold never appears as a fill larger than a button or a thin line.
- Gold on the cream background is only ~2.5:1. Use `text-ink` on gold fills, and never let gold be
  the only colour carrying text someone has to read (§10).

**Type** — role-named, so markup reads `text-h2`, not `text-4xl`. Each token carries its own
line-height, weight and tracking: `text-hero`, `text-h1`, `text-h2`, `text-h3`, `text-body-lg`,
`text-body`, `text-caption`, `text-eyebrow`, `text-button`. Families: `font-display` (Fraunces),
`font-body` (Manrope).

**Spacing** — 8px-based. Tailwind's 0.25rem base reproduces the doc's ladder
(4·8·12·16·24·32·48·64·96·128·160) at steps 1·2·3·4·6·8·12·16·24·32·40. Section rhythm has named
tokens: `py-section-sm` (64px), `py-section` (80px), `py-section-lg` (120px), `py-section-xl`
(160px). Gutters: `px-gutter` (16px), `px-gutter-lg` (24px).

**Containers** — `max-w-grid` (1440px, product grids) and `max-w-narrow` (680px, reading content).
Full-bleed sections simply take no max-width.

**Radius** — the whole radius scale is pinned to ≤2px so a stray `rounded-lg` can't soften the
design by accident.

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/collections`, `/collections/:category` | Collections |
| `/find-your-fit` | Find Your Fit |
| `/about` | About Us |
| `/product/:productId` | Product Detail |
| `/cart` | Cart |
| `/checkout` | Checkout |
| `/order-confirmation/:orderId` | Order Confirmation |
| `/profile` | redirects to `/profile/orders` |
| `/profile/orders`, `/profile/addresses`, `/profile/wishlist` | Profile sub-routes |
| `/login`, `/register` | Auth |
| `/privacy-policy`, `/terms-of-service` | Legal |
| `*` | 404 |
