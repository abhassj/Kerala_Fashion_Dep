# Kerala Fashion — Design Doc

*Rev. 2 — the visual system below is unchanged by the marketplace pivot (single-brand D2C → multi-vendor marketplace). One new component has been added: §6.1, Brand Attribution Tag, needed now that every product is credited to a partner brand. Everything else in this document carries forward as-is.*

*Rev. 2.1 (Phase 1.5 polish pass) — additions and one correction, all driven by what the build actually needed:*
- *§5 — **corrected**: full-bleed is no longer specified as `100vw`. `100vw` includes the scrollbar gutter and was the documented origin of a page-level horizontal scrollbar. Also adds the containment rule for horizontally scrolling rows.*
- *§6.2 — new: Product Carousel (chevron controls, hidden scrollbar, no auto-advance).*
- *§6.3 — new: Collections Controls (breadcrumb, category row, subcategory chips, Filter & Sort drawer, 3-up grid).*
- *§9.1 — new: scroll-reveal implementation rules, including visible-by-default degradation.*
- *§9.2 — new: where sticky is and is not used.*

*Rev. 2.2 — the hero pin, reinstated. It was dropped in 2.1 because it fought the navbar; the real fault was the navbar's fixed 80px trigger, not the pin. §6 now defines the trigger as hero-relative, which lets both work as intended. The footer reveal is added alongside it. §9.2's table and constraints updated.*

## 1. Design Direction

The brief is Prada's restraint — full-bleed imagery, generous whitespace, a navigation that gets out of the way — applied to a palette that's warm rather than stark. Where Prada's discipline comes from black-and-white minimalism, Kerala Fashion's comes from **kasavu**: the gold zari border woven into traditional Kerala drapery, used sparingly, only along edges, only where it's meant to catch the eye.

That's the governing rule for every decision below: **ivory and charcoal carry the page; gold only ever marks a boundary or a moment** — a hover, a border, a call to action. It never fills a page and it never competes with a product photo.

---

## 2. Color System

| Color | Hex | Role | Usage share |
|---|---|---|---|
| Background | `#F8F5F0` | Every page/section background | 50% |
| Ink | `#2B2B2B` | Headings, body text, nav links, footer/dark section bg | 20% |
| Gold | `#B8986A` | Borders under headings, hover underlines, primary buttons, eyebrow labels | 10% |
| Sand | `#D8C6AF` | Card backgrounds, dividers, image placeholders, subtle borders | 10% |
| Muted | `#6B6B6B` | Secondary text — descriptions, captions | 5% |
| Ivory | `#EFE7DC` | Alternate section backgrounds (FAQ, testimonials) | 3% |
| Gold Light | `#D4B896` | Hover state on gold elements only — never standalone | 1% |
| Cream-on-dark | `#F8F5F0` | Text on dark `#2B2B2B` sections (footer, announcement bar) | 1% |

### CSS variables
```css
--kf-bg: #F8F5F0;
--kf-ink: #2B2B2B;
--kf-gold: #B8986A;
--kf-sand: #D8C6AF;
--kf-muted: #6B6B6B;
--kf-ivory: #EFE7DC;
--kf-gold-light: #D4B896;
--kf-cream-on-dark: #F8F5F0;
```

### Hard rule
Gold never appears as a fill larger than a button or a thin line. If gold is covering more than a hover state, a border, or a CTA, it's being overused.

---

## 3. Typography

**Display — Fraunces** (weights 300–600, italic available)
A soft, warm serif with real craft in its curves — used with restraint for headings, the hero line, and section titles. It carries the "heritage" half of the brand without tipping into anything ornate or bridal.

**Body / UI — Manrope** (weights 400–700)
A clean, modern grotesque for everything functional: body copy, navigation, buttons, product info, forms. Quiet enough to let Fraunces and the product photography lead.

Two families only. No third "accent" font — labels and eyebrows are just Manrope, uppercase, tracked out, in gold or ink.

### Type scale

| Role | Font | Size (desktop) | Weight | Notes |
|---|---|---|---|---|
| Hero Display | Fraunces | clamp(2.75rem, 5vw, 5.5rem) | 400 | line-height 1.05, tight tracking |
| H1 / Section Title | Fraunces | clamp(2rem, 4vw, 3.25rem) | 400 | line-height 1.1 |
| H2 | Fraunces | 1.75–2.25rem | 500 | line-height 1.15 |
| H3 / Card Title | Fraunces | 1.25–1.5rem | 500 | line-height 1.25 |
| Body Large | Manrope | 1.125–1.25rem | 400 | line-height 1.6, for intro/brand copy |
| Body | Manrope | 1rem | 400 | line-height 1.6 |
| Caption / Secondary | Manrope | 0.875rem | 400 | color `--kf-muted` |
| Eyebrow / Label | Manrope | 0.75–0.8125rem | 600 | uppercase, letter-spacing 0.12em, color `--kf-gold` on light bg only (see §10) |
| Button Label | Manrope | 0.875rem | 600 | uppercase, letter-spacing 0.08em |

---

## 4. Signature Element — The Kasavu Line

Every design needs one recurring detail that's unmistakably *this* brand's. Here, it's a **paired gold rule** — a thicker line with a shorter, thinner line beneath it — a direct, literal nod to the layered gold border of a kasavu drape.

```
━━━━━━━━━━━━━━━━━━━━━━━━━━  (1.5px, #B8986A, full measure)
   ━━━━━━━━━━━━━━━━━         (1px, #B8986A, ~55% width, offset left, 4px below)
```

**Where it appears:**
- Beneath every H1/section title, under the eyebrow label
- Framing the corners of the Featured Collection banner (top-left and bottom-right only — not a full box)
- As the divider directly above the footer

**Where it doesn't:** product cards, buttons, nav, forms. One signature motif, used in exactly the same handful of places every time — not scattered as generic decoration.

---

## 5. Layout & Spacing

- **Spacing scale (8px base):** 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128 · 160
- **Section vertical rhythm:** 64–80px padding on mobile, 120–160px on desktop — this is where the "Prada air" comes from; don't compress it to fit more in the fold
- **Container widths:**
  - Full-bleed (hero, banners): **full container width — not `100vw`.** `100vw` includes the scrollbar gutter, so on any desktop browser with a classic scrollbar a `100vw` element is 15–17px wider than the viewport and gives the whole page a horizontal scrollbar. Let full-bleed sections be ordinary block elements at `width: 100%`; they already span the viewport because no ancestor constrains them. Where a section genuinely must escape a constrained parent, use `margin-inline: calc(50% - 50vw)` with `width: auto`, never `width: 100vw`.
  - **Horizontally scrolling rows** (product carousels, chip rows) must be a single element that both scrolls and lays out its children. Nesting a `width: max-content` row inside a separate scrolling wrapper leaks the row's full content width into `document.documentElement.scrollWidth`, which produces a page-level horizontal scrollbar even though the row itself is correctly clipped. Where a section contains such a row, put `overflow-x: clip` on that section — **not `overflow: hidden`**, which creates a scroll container and silently breaks `position: sticky` on every descendant. Never put `overflow-x: hidden` on `html` or `body`.
  - Grid content (product grids, category tiles): max-width 1440px
  - Narrow reading content (About Us story, brand statement strip): max-width 680px, centered
- **Grid:** 12 columns desktop, 24px gutter · 4 columns mobile, 16px gutter
- **Corner radius:** near-zero (0–2px) across buttons, cards, and images. Sharp edges read editorial and premium; rounded corners read app-like and undercut the tone.

---

## 6. Components

### 6.1 Brand Attribution Tag *(new — added for the marketplace pivot)*
Every product now belongs to a partner brand, and that needs a consistent, low-key visual treatment so the multi-vendor model reads as intentional curation, not a bolted-on marketplace feature.

- **Label:** `Sold by [Brand Name]` on product cards where space allows; shortens to `by [Brand Name]` in tighter card layouts (e.g. carousel cards)
- **Placement:** directly below the product name, above the price — same position on every card type (Home carousel, Lookbook, Collections grid) and on the future Product Detail Page
- **Typography:** Manrope 400, 12–13px, color `--kf-muted` — deliberately quieter than the product name (Manrope 500, 15px, `--kf-ink`) so attribution reads as metadata, not as competing content
- **No gold, no badge treatment.** This is not a promotional element — it should feel like a byline, not a tag. Keeping it in `--kf-muted` also sidesteps the gold-on-cream contrast issue entirely (see §10)
- With a single brand currently in the system, the tag still renders on every card. It establishes the pattern now rather than being retrofitted when a second brand is onboarded

### Navbar
- **Transparent state** (top of page, over hero): no background, logo/text in `--kf-cream-on-dark`
- **Solid state** (once the hero is no longer behind the bar, or on hover/focus within the bar): background `--kf-bg`, text `--kf-ink`, hairline bottom border in `--kf-sand`
- **Trigger (revised Rev. 2.2):** the switch watches a sentinel at the top of the page content and flips when that sentinel reaches the underside of the bar — it does **not** use a fixed pixel threshold. The old "~80px" rule was a proxy for *am I over imagery or over content?*, and that proxy only holds while the hero scrolls away at the same rate as everything else. With the hero pinned (§9.2) it stays on screen for a full viewport, so a pixel threshold drops a solid cream bar onto still-visible hero imagery. On pages with no hero the bar is solid from the start, unchanged.
- Nav link hover: gold underline animates in from left, 1px, 250ms ease
- Transition between states: 300–350ms ease on background-color and color together, not a hard cut

### Buttons
| Variant | Background | Text | Border | Hover |
|---|---|---|---|---|
| Primary | `--kf-gold` | `--kf-ink` (see §10 — not cream) | none | bg → `--kf-gold-light` |
| Secondary | transparent | `--kf-ink` | 1px `--kf-ink` | bg → `--kf-ink`, text → `--kf-cream-on-dark` |
| On dark section | transparent | `--kf-cream-on-dark` | 1px `--kf-cream-on-dark` | bg → `--kf-gold`, text → `--kf-ink` |
| Text link | `--kf-ink` | — | — | gold underline slide-in |

Padding: 14px 32px. Radius: 0–2px. Transition: 220ms ease.

### 6.2 Product Carousel *(added Phase 1.5)*
A horizontally scrollable row of Product Cards, used for New Arrivals and intended for the PDP's related products.

- **Mechanism:** native scrolling with CSS scroll-snap (`snap-x snap-mandatory`, `snap-start` on each item). No carousel library.
- **Scrollbar:** hidden (`scrollbar-width: none` + `::-webkit-scrollbar { display: none }`) while the element stays genuinely scrollable — touch, trackpad and arrow keys all still work.
- **Controls:** bare chevrons, left and right, 1.5px stroke per §8, `--kf-ink`, no circular chrome, no fill, no shadow. Vertically centred on the **image box**, not the whole card — the card is taller than its image because of the name/brand/price block, so centring on the card sits them visibly low.
- **Step distance** is measured from a real card plus the real computed gap, never a hardcoded pixel value, so it stays correct at every breakpoint.
- **End states:** the leading arrow dims (opacity ~0.2) and becomes non-interactive at scroll start, the trailing one at scroll end. A row that fits entirely on screen disables both. Never leave a control that does nothing.
- **No auto-advance, ever.** Moving products under a reader fights the restraint the design is built on, and anything auto-moving past 5s would need a pause control to satisfy WCAG 2.2.2. The only thing on this site that moves on its own is the hero video.

### 6.3 Collections Controls *(added Phase 1.5)*
- **Breadcrumb:** `Home / Collections / [Category]`, eyebrow type in `--kf-muted` with the current item in `--kf-ink` and no link on itself. Real `<nav aria-label="Breadcrumb">` with an ordered list.
- **Category row:** flat text navigation, active item marked by a gold rule underneath. No pills, no boxes. Gold is the marker, never the label colour (§10).
- **Subcategory chips:** 1px `--kf-sand` border, `--kf-ink` text, transparent fill; hover moves the border to `--kf-gold`; active is a `--kf-ink` fill with `--kf-cream-on-dark` text. **Square corners (0–2px)** — chips are the single most likely place for the radius rule to erode, and rounding them makes the page read like a default template. Horizontally scrollable on narrow screens with the scrollbar hidden.
- **Filter & Sort:** one right-aligned trigger in eyebrow type with the §8 filter icon and an active-filter count, opening a right-hand drawer. Sort lives inside the drawer with the filters, not as a separate always-visible control. Focus trapped while open, `Esc` closes, focus returns to the trigger, background scroll locked, and the panel is `visibility: hidden` when closed so its controls leave the tab order.
- **Applied filters** appear as removable chips above the grid. Each chip's accessible name states its facet — "Remove filter: Brand — Studio Kasavu" — because "Remove filter" repeated eight times is useless to anyone listening rather than looking. A "Clear all" sits alongside.
- **Grid:** 3 columns desktop, 2 tablet, 2 mobile. Three-up is deliberate: fewer, larger images read editorial rather than transactional.

### Product Cards
- Image container: `--kf-sand` background (shows as a soft frame while loading, and as letterboxing if a photo isn't a clean 4:5)
- Image aspect ratio: 4:5, consistent across the entire grid
- Hover: image scales to 1.04, 400ms ease — no border appears, no card lift/shadow (keep it to the image only)
- Below image: product name (Manrope 500, 15px, `--kf-ink`), **Brand Attribution Tag (see §6.1)**, price (Manrope 600, 14px) — struck-through original price in `--kf-muted` next to discounted price in `--kf-ink` if on sale (not gold — see §10)

### Tags & Badges
- Discount badge ("20% OFF"): small rectangular tag, 0 radius, `--kf-gold` fill, `--kf-ink` text (not cream — contrast)
- New Arrival tag: `--kf-ink` fill, `--kf-cream-on-dark` text

### Forms & Inputs
- Underline-style, not boxed: transparent background, 1px bottom border in `--kf-sand`
- Focus state: bottom border shifts to `--kf-gold`, 200ms ease
- Label: eyebrow style, positioned above the field

### Announcement Bar
- Thin strip above the navbar: `--kf-ink` background, `--kf-cream-on-dark` text, centered, one line (e.g. shipping or a seasonal note)
- Optional: gold dot or hairline separators between multiple rotating messages

### Footer
- Background `--kf-ink`, text `--kf-cream-on-dark`
- Link hover → `--kf-gold`
- Kasavu Line divider directly above it, in gold, full width

---

## 7. Imagery & Photography Direction

- Warm, soft-contrast color grading across all photography — avoid cool/blue-toned shoots, they'll fight the ivory-gold palette
- Product grid: consistent 4:5 portrait crop, clean/plain backdrop, same lighting setup across the catalog so the grid feels curated, not assembled from mismatched shoots — **this matters more now, not less:** with products sourced from multiple brands, consistent photography treatment is what keeps the grid feeling like one storefront instead of a patchwork
- Hero & Lookbook: motion and candid styling over static studio poses — fabric movement is the whole point of showing a kurti in a video rather than a photo
- Placeholder/loading state: `--kf-sand` block, no gray skeleton screens — keep even the loading state on-palette

---

## 8. Iconography

- Line icons only, 1.5px stroke, no fills
- Color `--kf-ink` on light backgrounds, `--kf-cream-on-dark` on dark sections
- Active/selected states (wishlist filled, cart with items) shift to `--kf-gold`
- Keep icon set minimal: search, bag, wishlist heart, user, menu/close — no decorative icons elsewhere

---

## 9. Motion & Interaction

- Navbar transparent↔solid: 300–350ms ease
- Hover states (buttons, links, product images): 200–250ms ease, no bounce/elastic easing — motion should feel composed, not playful
- Scroll reveals: sections fade + translateY(16px→0) on entering viewport; grid items stagger 80–100ms apart, capped at ~6 items so it doesn't drag
- Respect `prefers-reduced-motion`: disable scroll-reveal and hover-scale animations, keep only functional transitions (navbar state, focus states)

### 9.1 Scroll reveals — implementation rules *(added Phase 1.5)*
- `IntersectionObserver` only. Unobserve after firing; a reveal happens once.
- **Content is visible by default and only hidden once the observer is actually attached.** An `opacity-0` initial class in the markup makes a broken observer — a bundle error, a blocked script, an old browser — indistinguishable from an empty page. The animation is an enhancement layered on top of working content, never a precondition for seeing it.
- Elements already within the viewport at mount skip straight to visible, so the first paint isn't a flash of hidden content.
- Animate `transform` and `opacity` only. Never animate layout properties.

### 9.2 Sticky & pinned sections *(added Phase 1.5)*
Sticky is used **sparingly and deliberately**. A site where every section pins reads as a template, which is the opposite of the restraint this design is built on. CSS `position: sticky` only — no scroll-jacking, no smooth-scroll hijacking of the page, and no animation libraries (no GSAP, Framer Motion, Lenis, AOS).

**Where it is used — three places, and only these:**

| Location | Treatment | Why |
|---|---|---|
| **Home — hero** | Hero pins; the page scrolls up over it | The signature moment. Requires the §6 navbar trigger to be hero-relative rather than a pixel count — the two only coexist that way |
| **Site-wide — footer** | Footer pins to the viewport bottom *behind* the main column, revealed as the page slides off it | Gives the end of every page a deliberate close instead of just running out of content |
| About Us intro | Image column pins, story scrolls beside it | The image is the subject the copy describes; holding it reads as intent |
| Home — craft teaser | Same: image holds, copy moves | Mirrors About Us, reinforcing the pattern rather than inventing a second one |
| Collections — subcategory chips + Filter & Sort bar | Bar pins below the navbar | Functional, not atmospheric: keep narrowing a long grid without scrolling back up. `top` matches navbar height per breakpoint |

**How the two full-page pins are built.** Both rely on the same thing: the main column is `position: relative; z-index: 10` with an opaque `--kf-bg` background, so *content* is what covers the hero above it and the footer below it. No z-index juggling between individual sections, and nothing to re-sync when sections are added. The footer reveal is pure CSS — measuring the footer in JS to reserve margin would make layout depend on a script having run, which is how you get CLS on a slow connection.

**Where it is deliberately NOT used:**
- **Product grids, category tiles, the lookbook.** Nothing there benefits; pinning them would be motion for its own sake, and pinning inside a scrolling grid fights the scan pattern.

**Constraints:**
- Column pins (About Us, craft teaser) and the hero pin are `lg` and up only. On a phone the viewport is short, browser chrome resizes it mid-scroll, and a pinned full-height element mostly reads as a page that won't scroll. Two exceptions, both because they are functional rather than atmospheric: the Collections bar and the footer reveal stay at every width.
- All pin behaviour is off under `prefers-reduced-motion`; sections render in their final state.
- Reserve space for anything that moves. CLS budget: **0 on Home, ≤0.01 on Collections.**

---

## 10. Accessibility & Contrast Notes

Ran the actual contrast numbers on this palette, since it matters for real usage, not just how it looks in a mockup:

- **`#2B2B2B` ink on `#F8F5F0` background: ~13:1** — excellent, exceeds WCAG AAA. This is the workhorse pairing and it's very safe.
- **`#B8986A` gold against `#F8F5F0` background: ~2.5:1** — this fails WCAG AA even at the large-text threshold (needs 3:1 minimum, 4.5:1 for normal text). This applies in *either* direction — gold text on cream, or cream text on a gold fill, both land at the same ~2.5:1.

**What this means practically:**
- Gold-filled buttons should use **`--kf-ink` text, not cream** — ink-on-gold lands around 5.2:1, which passes AA comfortably. I've reflected this in the button spec above rather than the cream-text version implied by the original notes.
- Gold as **standalone body/label text directly on the cream background** (e.g. an eyebrow label) is technically under the accessible threshold. Two ways to handle it, your call: (a) keep gold labels but treat them as decorative/branding rather than essential-to-read text — always paired with a dark heading right below so the information isn't lost if the gold is hard to read, or (b) use gold only for non-text elements (lines, borders, button fills with dark text) and set eyebrow labels in `--kf-muted` or `--kf-ink` instead. I'd lean toward (a) since it preserves the palette exactly as specified — the eyebrow label is always a secondary cue sitting right above a fully legible heading, never the only place the information lives.
- Gold text **on the dark `#2B2B2B` sections works fine** (~5.2:1, passes AA) — so gold links/accents in the footer are safe as-is.
- The Brand Attribution Tag (§6.1) is set in `--kf-muted`, not gold, specifically to stay clear of this issue — muted-on-cream comfortably passes AA for secondary text.

---

## Quick Reference — Do / Don't

**Do**
- Let `--kf-bg` carry the page; treat every other color as a guest
- Use the Kasavu Line only in its defined spots — headings, banner corners, footer divider
- Keep corners sharp (0–2px) everywhere
- Use `--kf-ink` text on gold fills, always
- Show the Brand Attribution Tag consistently on every product card, in `--kf-muted`, never gold or badge-styled

**Don't**
- Fill a section or a large block with gold
- Use gold as the only color carrying critical text (prices, labels people must read)
- Add a second signature motif — one is the point
- Round corners to "soften" the design — that's not the direction
- Style brand attribution as a promotional badge — it's a byline, not a call to action
