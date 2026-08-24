# Kerala Fashion — Implementation Plan

*Rev. 2 — updated for the marketplace pivot (single-brand D2C → multi-vendor marketplace) and the expanded demo scope (Home + Collections + About Us, frontend only, before backend work begins).*

## Guiding Principle
Work proceeds in phases, gated by client approval at key checkpoints. **Phase 1 exists purely to validate visual direction and the marketplace-facing UI patterns** (brand attribution, curator narrative) — fully styled pages with placeholder content — before any backend or full-scope work begins. This keeps rework risk low and gets client buy-in early, on both the visual system and the new business model as it shows up on-page.

---

## Phase 0: Setup — done
- Initialize frontend repo (React + Vite)
- Set up base project structure and routing (React Router) with stub routes for all planned pages
- Configure tooling: linting/formatting, styling approach, font/color design tokens from the client's brand reference
- Set up Vercel project for instant shareable preview deployments

---

## Phase 1: Frontend Demo — Home, Collections, About Us — PRIORITY

> **Change from Rev. 1:** originally this phase covered Home only, with every other page behind a "Coming Soon" placeholder. It now covers three pages, because Collections and About Us are where the marketplace pivot is most visible — brand attribution on the product grid, and the rewritten curator narrative — and both need client sign-off before backend investment begins.

**Goal:** Fully styled, interactive, high-fidelity Home, Collections, and About Us pages using placeholder text/images/dummy product data, deployed to a shareable Vercel preview link, for client sign-off on visual direction, the brand-attribution pattern, and the curator narrative.

**Explicitly out of scope for this phase:** backend, database, real product data, authentication, cart/checkout logic, real vendor data. Other pages (Find Your Fit, Product Detail, Cart, etc.) are not built out — they route to a shared "Coming Soon" page instead of a blank/broken route.

### Tasks

**Global**
1. Apply client's brand palette, fonts, and visual references to global design tokens
2. Build a shared **"Coming Soon"** page/component and wire it up to every route other than Home, Collections, and About Us (Find Your Fit, Product Detail, Cart, etc.), so the live preview never dead-ends on a blank or broken page
3. Build global **Navbar** component — transparent-over-hero state, solid-on-scroll transition (~50–100px threshold), solid-on-hover trigger, responsive mobile menu behavior
4. Build reusable **Product Card** component, including the new Brand Attribution Tag (design spec: `docs/kerala-fashion-design-doc.md` §6.1) — this one component is shared across Home, Collections, and eventually PDP, so it's worth getting right once
5. Build a small placeholder dataset that includes a `brand` field on every dummy product (even with only one brand name repeated), so the attribution pattern is visibly exercised in the demo rather than hidden

**Home**
6. Build **Hero** section — full-bleed autoplay looped video (placeholder/stock footage), static image fallback, overlaid logo, tagline, scroll cue, CTA links
7. Build **Brand Statement** strip
8. Build **Category Tiles** section — 4 tiles, placeholder imagery, hover states
9. Build **Featured Collection** banner
10. Build **New Arrivals / Bestsellers** carousel — using the shared Product Card component (task 4)
11. Build **Lookbook strip** — placeholder editorial images, "Shop this Look" tag styling
12. Build **Find Your Fit teaser banner** (the teaser only — the page itself is Phase 2)
13. Build **Kerala craft / brand story** teaser section
14. Build **Footer**

**Collections**
15. Build category/subcategory filter UI (Premium/Daily/Luxury/Discounts, with Kurtis/2 Pc/3 Pc/Others under Premium & Daily)
16. Build **Brand filter** control — functional against the placeholder dataset even though it will only show one option today
17. Build price/fabric/color/size filters and new/price/popularity sort
18. Build product grid using the shared Product Card component, with pagination or infinite scroll (TBD)
19. Wire category/subcategory views to URL params

**About Us**
20. Draft and implement the curator-narrative copy (see PRD §7.4) — the Kerala craft story stays, reframed as "what we look for in our partner brands" rather than "our own manufacturing story"
21. Build the photography-led layout: brand story section, contact details/form folded into the page (no standalone Contact page)

**QA & Ship**
22. Responsive QA — mobile, tablet, desktop
23. Cross-browser check (Chrome, Safari, Edge minimum)
24. Deploy to Vercel preview and share the link with the client for review

### Exit Criteria
- Client has reviewed the live preview of Home, Collections, and About Us and approved (or given specific revision notes on) the visual direction, the brand-attribution pattern, the curator narrative, section flow, and navbar behavior
- Any revisions from this round are completed and re-approved

---

## Phase 2: Backend & Frontend Build-Out (run in parallel)
Once Phase 1 is approved, backend and frontend work proceed **simultaneously** rather than sequentially. Each remaining page moves from "Coming Soon" to fully built as its frontend work completes, then goes live with real data once wired to the backend in Phase 3.

### 2A: Backend & Data Layer
- MongoDB Atlas setup
- Cloudinary setup
- **Schema implementation:** Category, Product, User, Cart, Order — **plus a new Vendor entity**
  - **Vendor:** name, slug, logo/asset references, short description, contact info, status (active/inactive). No self-serve application fields needed yet (no public onboarding flow this phase) — records are created directly by an admin
  - **Product:** gains a required `vendorId` reference. Every product belongs to exactly one vendor from day one, even while there's only one vendor in the system
  - **Order:** each order line item carries its own `vendorId` (inherited from the product), even though every order today will only ever reference one vendor. This is the one piece of schema that's genuinely cheaper to build correctly now than to retrofit later — splitting an order into per-vendor shipments/payouts is a straightforward query against this field once there's a second vendor, and a painful migration if it's bolted on afterward
- Core REST APIs (categories, products, vendors, auth, cart, orders)
- Seed script with realistic sample data, including the one live vendor record

### 2B: Frontend Build-Out (remaining pages, placeholder data initially)
- Find Your Fit page — quiz flow UI + results grid (brand filter carries over from Collections)
- Product Detail page template — including the Brand Attribution Tag, prominent near the product title
- Cart & Checkout UI (no live payment yet) — group line items by vendor in the cart UI even before order-splitting logic exists, so the pattern is established
- Profile page shells (Orders / Addresses / Wishlist)
- Login / Register UI
- Privacy Policy / Terms pages (content pending from client)
- 404 page
- Each page replaces its "Coming Soon" placeholder as soon as it's ready, so the live site fills in progressively rather than flipping all at once

### 2C: Admin — Vendor Management (new, minimal scope for now)
- Basic CRUD for Vendor records (admin-created, no vendor-facing login or dashboard)
- Assign/edit `vendorId` on products
- **Explicitly deferred:** vendor self-serve application flow, vendor-facing dashboard/portal, payout tracking UI — none of this is justified until there's a second vendor to onboard

## Phase 3: Integration
- Connect frontend pages to live backend APIs, replacing placeholder/dummy data as each page's backend counterpart is ready
- End-to-end testing of browsing, filtering (including brand filter), and cart flows against real data

## Phase 4: Payments & Checkout Integration
- Payment gateway integration (Razorpay assumed — confirm)
- Order creation & confirmation flow tied to real payment status
- COD support if required (confirm with client)
- **New, revisit once a second vendor is close:** payment splitting / commission handling — not required for a single-vendor launch, since all revenue currently flows to one party, but the Order schema (§2A) is already structured to support it when needed

## Phase 5: Auth & Account Features
- Registration/login (JWT-based)
- Live order history, address management, wishlist

## Phase 6: Admin Panel (buyer-facing operations)
- Product management (create/edit/delete, Cloudinary image upload)
- Category management
- Order management (status updates)
- Decision needed: embedded under `/admin` vs standalone app

## Phase 7: QA, Performance & Polish
- Full functional QA across devices/browsers
- Performance pass (image optimization, lazy loading, bundle size)
- SEO basics (meta tags, sitemap, semantic structure)
- Basic accessibility pass (alt text, contrast, keyboard nav)

## Phase 8: Launch
- Real product catalog upload (150–200 SKUs, single vendor)
- Final client review & sign-off
- Production deployment (Render backend, Vercel frontend)
- Post-launch monitoring window

---

## Open Decisions to Revisit Before Phase 3
- Luxury wears subcategory structure
- Discounts & Deals mechanism
- Size-wise stock tracking
- Payment gateway confirmation
- Admin panel architecture (embedded vs standalone)
- **Vendor commission / payout model** (new) — needed before Phase 4, not before Phase 3
- **Fulfillment ownership** (new) — does Kerala Fashion hold inventory and ship, or does the vendor ship direct? Needed before Phase 4/multi-shipment order logic, not before Phase 3
- **Returns & refunds ownership** (new) — centralized vs routed to originating vendor
- **When to build a vendor-facing portal** (new) — trigger point is "second vendor onboarded," not a fixed phase

---

*Note: no calendar-based timeline is included here since team capacity/availability hasn't been factored in yet — happy to add estimated durations per phase once that's confirmed.*
