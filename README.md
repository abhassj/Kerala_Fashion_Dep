# Kerala Fashion

Ecommerce site for Kerala Fashion — a women's kurti brand (Premium / Daily / Luxury wear +
Discounts & Deals).

**Current status: Phase 0 (Setup) complete.** Every page in the PRD site structure has a stub route
that renders a plain placeholder. No homepage sections, no backend, no deployment yet.

## Repo layout

Single repo, one folder per deployable, with everything project-wide at the root.

```
frontend/          React + Vite app — see frontend/README.md
backend/           placeholder; Node + Express work begins in Phase 2
docs/              PRD, implementation plan, design doc — source of truth
scripts/           one-off project tooling (currently just logo processing)
brand logo.png     raw logo as supplied by the client — see "Brand assets"
```

Project-wide tooling (`.gitignore`, `.gitattributes`, `.editorconfig`) lives at the root. Anything
specific to building the frontend — `package.json`, ESLint, Prettier, Vite — lives inside
`frontend/`, so each deployable stays self-contained.

## Running it

All frontend commands run from inside `frontend/`:

```bash
cd frontend
npm install
npm run dev
```

See [`frontend/README.md`](frontend/README.md) for the full script list, project structure, design
tokens and route table.

## Docs

These govern the build and are the source of truth:

| Doc | What it governs |
| --- | --- |
| [`kerala-fashion-PRD.md`](docs/kerala-fashion-PRD.md) | Scope, site structure, page requirements |
| [`kerala-fashion-implementation-plan.md`](docs/kerala-fashion-implementation-plan.md) | Phase order and what's in/out of each phase |
| [`kerala-fashion-design-doc.md`](docs/kerala-fashion-design-doc.md) | Colour, type, spacing, components, motion, accessibility |

## Brand assets

`brand logo.png` at the repo root is the **raw asset as supplied** — a flattened 3.4MB raster with
the ivory linen backdrop baked in, no vector source. It is kept as the archival original and is not
referenced by the app.

The app uses three derived variants in
[`frontend/src/assets/`](frontend/src/assets/), generated from it by
[`scripts/generate-logo-variants.py`](scripts/generate-logo-variants.py):

| File | Use |
| --- | --- |
| `logo-color.png` | Full-colour navy + gold, transparent background |
| `logo-ink.png` | Solid `#2B2B2B` — light and solid backgrounds (navbar solid state) |
| `logo-cream.png` | Solid `#F8F5F0` — dark backgrounds and the transparent-over-hero navbar |

**These are a stopgap for the Phase 1 demo, not the final production asset.** They are upscaled
inference from a raster, so they will not stay crisp at large sizes and can't be recoloured or
reflowed. A proper vector (SVG) logo needs to be requested from the client; when it arrives, replace
all three files and delete the generation script.
