# Kerala Fashion — Implementation Plan

## Guiding Principle
Work proceeds in phases, gated by client approval at key checkpoints. **Phase 1 exists purely to validate visual direction** — a fully styled homepage with placeholder content — before any backend or full-scope work begins. This keeps rework risk low and gets client buy-in early.

---

## Phase 0: Setup
- Initialize frontend repo (React + Vite)
- Set up base project structure and routing (React Router) with stub routes for all planned pages
- Configure tooling: linting/formatting, styling approach, font/color design tokens from the client's brand reference
- Set up Vercel project for instant shareable preview deployments

---

## Phase 1: Homepage Demo — PRIORITY
**Goal:** A fully styled, interactive, high-fidelity Home page using placeholder text/images/video, deployed to a shareable Vercel preview link, for client sign-off on visual direction.

**Explicitly out of scope for this phase:** backend, database, real product data, authentication, cart/checkout logic. Other pages (Collections, Find Your Fit, About, etc.) are not built out — they route to a shared "Coming Soon" page instead of a blank/broken route.

### Tasks
1. Apply client's brand palette, fonts, and visual references to global design tokens
2. Build a shared **"Coming Soon"** page/component (on-brand, minimal — logo, short message, maybe a way back to Home) and wire it up to every route other than Home (Collections, Find Your Fit, About Us, Product Detail, Cart, etc.), so the live preview never dead-ends on a blank or broken page
3. Build global **Navbar** component
   - Transparent-over-hero state
   - Solid-on-scroll transition (smooth, ~50–100px threshold)
   - Solid-on-hover trigger (for mega-menu legibility)
   - Responsive mobile menu behavior
4. Build **Hero** section
   - Full-bleed autoplay looped video component (placeholder/stock footage until client footage is ready)
   - Static image fallback for slow connections or if video isn't ready in time
   - Overlaid logo, tagline, scroll cue, CTA links
5. Build **Brand Statement** strip
6. Build **Category Tiles** section — 4 tiles, placeholder imagery, hover states
7. Build **Featured Collection** banner
8. Build **New Arrivals / Bestsellers** carousel — placeholder product cards from a static dummy data array (no backend)
9. Build **Lookbook strip** — placeholder editorial images, "Shop this Look" tag styling
10. Build **Find Your Fit** teaser banner
11. Build **Kerala craft / brand story** teaser section
12. Build **Footer**
13. Responsive QA — mobile, tablet, desktop
14. Cross-browser check (Chrome, Safari, Edge minimum)
15. Deploy to Vercel preview and share the link with the client for review

### Exit Criteria
- Client has reviewed the live preview and approved (or given specific revision notes on) the visual direction, hero treatment, section flow, and navbar behavior
- Any revisions from this round are completed and re-approved

---

## Phase 2: Backend & Frontend Build-Out (run in parallel)
Once Phase 1 is approved, backend and frontend work proceed **simultaneously** rather than sequentially — this shortens the overall timeline, since neither track blocks the other early on. Each remaining page moves from "Coming Soon" to fully built as its frontend work completes, then goes live with real data once wired to the backend in Phase 3.

### 2A: Backend & Data Layer
- MongoDB Atlas setup
- Cloudinary setup
- Schema implementation (Category, Product, User, Cart, Order)
- Core REST APIs (categories, products, auth, cart, orders)
- Seed script with realistic sample data

### 2B: Frontend Build-Out (remaining pages, placeholder data initially)
- Collections page — category/subcategory filter UI, product grid, sort/filter controls
- Find Your Fit page — quiz flow UI + results grid
- About Us page — brand story layout + contact section
- Product Detail page template
- Cart & Checkout UI (no live payment yet)
- Profile page shells (Orders / Addresses / Wishlist)
- Login / Register UI
- Privacy Policy / Terms pages (content pending from client)
- 404 page
- Each page replaces its "Coming Soon" placeholder as soon as it's ready, so the live site fills in progressively rather than flipping all at once

## Phase 3: Integration
- Connect frontend pages to live backend APIs, replacing placeholder/dummy data as each page's backend counterpart is ready
- End-to-end testing of browsing, filtering, and cart flows against real data

## Phase 4: Payments & Checkout Integration
- Payment gateway integration (Razorpay assumed — confirm)
- Order creation & confirmation flow tied to real payment status
- COD support if required (confirm with client)

## Phase 5: Auth & Account Features
- Registration/login (JWT-based)
- Live order history, address management, wishlist

## Phase 6: Admin Panel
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
- Real product catalog upload (150–200 SKUs)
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

---

*Note: no calendar-based timeline is included here since team capacity/availability hasn't been factored in yet — happy to add estimated durations per phase once that's confirmed.*
