# Kerala Fashion — Product Requirements Document (PRD)

*Rev. 2 — updated to reflect the pivot from single-brand D2C to multi-vendor marketplace. Superseded sections from Rev. 1 are noted inline where the change is significant.*

## 1. Project Overview
Kerala Fashion is a **multi-vendor ecommerce marketplace** for women's kurtis. The platform hosts products listed by multiple partner clothing companies ("brands") and sells them to shoppers under a single, curated storefront experience — Premium, Daily, and Luxury wear collections alongside curated Discounts & Deals. Today there is one partner brand on the platform; the product, schema, and admin experience are being built to scale to many without rework.

> **Change from Rev. 1:** Kerala Fashion was originally scoped as a single-brand D2C site (the brand *is* the manufacturer). It is now a platform that other companies sell *through* — Kerala Fashion curates, presents, and transacts on their behalf. This is a business-model change, not a visual or category-taxonomy change.

## 2. Objectives
- Deliver a visually premium, editorial-feeling online store, not a generic catalog-style site — and not a site that reads as a mismatched aggregator, despite sourcing from multiple companies
- Enable full ecommerce functionality: browsing, filtering, cart, checkout, order management — including checkout that may span products from more than one brand once the vendor base grows
- Give the client an easy-to-manage product/admin system for ~150–200 SKUs today, with room to grow to multiple partner brands and their combined catalogs
- Differentiate from typical ethnic-wear ecommerce through unique interactive discovery (Find Your Fit) and strong visual storytelling (Lookbook, brand story)
- Present partner brands with clear, consistent attribution ("Sold by [Brand]") so the marketplace model is transparent to shoppers without undermining the curated, single-storefront feel

## 3. Target Audience

**Shoppers** (primary, demo-facing)
- Women shopping for premium/daily/luxury Indian ethnic wear (kurtis, 2pc/3pc sets)
- Primarily India-based customers (assumption — confirm with client)
- Occasion-driven shoppers (festivals, weddings, daily wear, office wear) — the core insight behind Find Your Fit

**Partner brands** (secondary, not demo-facing yet)
- Clothing companies who want to list kurtis on the platform
- Currently one partner brand, onboarded manually by the Kerala Fashion team — no self-serve application or vendor-facing dashboard exists yet, and none is required for the current phase
- The schema and admin tooling should not block future growth here, but building a full vendor onboarding/self-serve experience is explicitly **out of scope** until there's a second brand to justify it

## 4. Tech Stack
| Layer | Technology |
|---|---|
| Frontend | React + Vite |
| Backend | Node.js + Express |
| Database | MongoDB |
| Image/Media storage | Cloudinary |
| Backend hosting | Render |
| Frontend hosting | Vercel |

## 5. Site Structure

### 5.1 Main navigation pages
1. Home
2. Collections
3. Find Your Fit
4. About Us (includes brand story + contact)

*Nav structure is unchanged by the marketplace pivot — all four pages remain locked in. Find Your Fit's actual build is deferred to Phase 2 (see §10 and the Implementation Plan); it is not part of the current demo round.*

### 5.2 Supporting / utility pages
- Product Detail Page
- Cart
- Checkout / Payment
- Order Confirmation
- Profile (Orders, Addresses, Wishlist)
- Login / Register
- Privacy Policy
- Terms of Service
- 404 / Not Found

## 6. Category & Product Taxonomy

Taxonomy stays platform-owned — brands do not define their own categories. Every partner brand's products get slotted into Kerala Fashion's existing structure, not the other way around.

**Main categories**
- Premium wears
- Daily wears
- Luxury wears
- Discounts & Deals

**Subcategories** (confirmed for Premium & Daily wears only)
- Kurtis (Top only)
- 2 Pc Set (Top & Bottom)
- 3 Pc Set (Top, Bottom & Dupatta)
- Others

**New: Brand as a product dimension**
Every product belongs to exactly one partner brand (Vendor). Brand is not a category — it's a separate, cross-cutting attribute, the same way color or fabric is. A single "Daily Wears → Kurtis" grid can and should contain products from multiple brands once more are onboarded.

**Pending decisions** (deferred by client, to revisit before backend/schema finalization — schema is being built to absorb any outcome without rework):
- Luxury wears subcategory structure
- Discounts & Deals mechanism (auto discount-based vs manually curated vs both)
- Size-wise stock tracking (per-size inventory vs single stock count)
- Payment gateway — assumed Razorpay (India-based), to confirm
- Admin panel — embedded in main app vs standalone app
- **Vendor payout & commission model** (new) — how the platform's cut is calculated and how/when partner brands get paid out
- **Fulfillment ownership** (new) — does Kerala Fashion hold inventory and ship, or does each brand pack and ship its own orders directly to the customer? This determines whether a multi-brand order needs to split into separate shipments/tracking numbers.
- **Returns & refunds ownership** (new) — handled centrally by Kerala Fashion, or routed back to the originating brand?

## 7. Page-Level Requirements

### 7.1 Home Page
Purpose: aesthetic brand showcase + primary entry point into shopping. Stays product-first and editorial — this is not the place to introduce "browse by brand" as a concept; that lives on Collections.

Section order (unchanged):
1. **Hero** — full-bleed autoplay looped video, logo + tagline overlay, scroll cue, overlaid CTA links (e.g. "Shop Premium Wears" / "Shop Daily Wears")
2. **Brand statement strip** — single line of brand copy, generous whitespace
3. **Category tiles** — 4 large visual tiles (Premium / Daily / Luxury / Discounts & Deals), image + label, hover state
4. **Featured collection banner** — full-width editorial image + short copy + CTA
5. **New Arrivals / Bestsellers carousel** — horizontally scrollable product cards, each carrying the standard "Sold by [Brand]" attribution (see §7.9)
6. **Lookbook strip** — 2–3 editorial styled shots with "Shop this Look" tags
7. **Find Your Fit teaser banner** — visual CTA into the quiz page
8. **Kerala craft / brand story teaser** — short paragraph + photo, links to About Us
9. **Footer** — nav links, social icons, Privacy/Terms, contact basics

**Navbar behavior (site-wide, most visible on Home):** transparent over the hero, solid elsewhere, as in Rev. 1 — but the *trigger* changed in Design Doc Rev. 2.2. It is no longer a fixed ~50–100px scroll threshold; the bar stays transparent for exactly as long as the hero is behind it, measured against a sentinel at the top of the page content. This was required to pin the hero (Design Doc §9.2) without dropping a solid bar onto visible hero imagery.

### 7.2 Collections Page
- All 4 main categories, with subcategory filtering (Kurtis / 2 Pc Set / 3 Pc Set / Others) under Premium & Daily wears
- Filters: price range, fabric, color, size; sort by new/price/popularity
- **New:** Brand filter — lets a shopper narrow results to a specific partner brand. Built now even with a single brand in the system, so it doesn't need retrofitting later; with one brand it will simply show one option.
- Product grid with pagination or infinite scroll (TBD)
- Category and subcategory views addressable via URL params
- Each product card in the grid carries the standard "Sold by [Brand]" attribution (see §7.9)

### 7.3 Find Your Fit Page
*Deferred to Phase 2 — not part of the current demo round. Requirements below are unchanged from Rev. 1 and remain the target spec when this page is built.*
- Step-based interactive quiz:
  1. Occasion (Wedding guest / Festive-Pooja / Office & daily / Casual outing / Engagement or reception)
  2. Comfort preference (Fitted & sleek / Flowy & relaxed / Statement & bold)
  3. Color mood (visual swatches: pastels / jewel tones / earthy neutrals / bold prints)
  4. Budget range
- Optional festival quick-start entry points (Onam, Vishu, Eid, wedding season)
- Results: curated product grid mapped to existing product filters (brand filter applies here too, inherited from Collections)
- Optional: "Styled looks for [occasion]" editorial section at end of results

### 7.4 About Us Page
**This section changes materially from Rev. 1.** The narrative shifts from an artisan/manufacturer story to a curator/platform story:

- **Old framing:** "our craft, our fabric sourcing, our tailoring" — Kerala Fashion as the maker
- **New framing:** Kerala Fashion as the curator — vetting and bringing together quality kurti makers under one trusted, editorial storefront. The Kerala craft narrative (fabric, tailoring tradition, regional heritage) stays, but reframed as *what we look for in the brands we work with*, not *what we personally make*
- Contact details/form remain folded into this page (rather than a standalone Contact page, unless client requests otherwise)
- This page is part of the current demo round — copy direction needs client sign-off alongside the visual design, since it's a bigger change than the layout suggests

### 7.5 Product Detail Page
*Not part of the current demo round (frontend-only phase covers Home, Collections, About Us). Requirements below are the target spec for when this page is built.*
- Image gallery (Cloudinary-hosted, zoom/carousel)
- Product info: name, price, discount (if any), fabric, color, size selector
- **New:** "Sold by [Brand]" attribution, prominent near the product title (see §7.9)
- Add to cart / wishlist actions
- Basic size & fit guidance
- Related products (may cross brands)

### 7.6 Cart / Checkout / Order Confirmation
*Not part of the current demo round.*
- Cart: item list, quantity update, remove, subtotal. **New consideration:** if a cart contains products from more than one brand, the UI should make that legible (e.g. grouping line items by brand) even before backend order-splitting logic exists
- Checkout: address entry/selection, payment method, order summary
- Payment: gateway integration (Razorpay assumed)
- Order confirmation: summary + order number. **New consideration:** an order spanning multiple brands may eventually generate multiple shipments — deferred to the fulfillment-ownership decision in §6

### 7.7 Profile
- Order history, saved addresses, wishlist

### 7.8 Auth
- Login / Register (email/phone-based, method TBD)

### 7.9 New: Brand Attribution Component (cross-page)
A single, consistent pattern used everywhere a product appears — Home carousel, Lookbook, Collections grid, and eventually PDP:
- Label: "Sold by [Brand Name]" or "by [Brand Name]" depending on space
- Positioned directly below the product name, above or beside the price
- Secondary/muted styling — never competes with the product name or price for attention (full visual spec in the Design Doc)
- With a single brand currently in the system, this still renders and is still visible — it's establishing the pattern, not waiting for a second brand to exist

### 7.10 Legal
- Privacy Policy, Terms of Service
- **New (flag for later, not blocking):** Terms of Service will eventually need a marketplace-specific clause set (platform liability, brand responsibilities) once a second brand is onboarded — not needed for the current single-brand phase

## 8. Design Requirements
- Premium, editorial visual language — inspired by luxury fashion ecommerce references (e.g. Prada): full-bleed imagery/video, generous whitespace, minimal over dense
- Brand color palette, fonts, and visual references supplied by client, applied from the demo stage onward — **unchanged by the marketplace pivot**
- Fully responsive across mobile, tablet, desktop (ethnic-wear ecommerce in India skews mobile-heavy — confirm priority with client)

## 9. Non-Functional Requirements
- **Performance:** optimized image delivery via Cloudinary (responsive sizes, lazy loading)
- **SEO:** clean URLs, meta tags, semantic markup on category/product pages
- **Security:** hashed passwords/JWT auth, HTTPS, secure payment handling
- **Scalability:** architecture supports current 150–200 SKU catalog with headroom to grow — now explicitly including headroom for additional partner brands, not just more products from one brand

## 10. Demo Phase Scope & Success Criteria

**Demo scope (current round):** Home, Collections, and About Us pages — frontend only, built against placeholder/dummy data. No backend, no database, no real product data, no authentication, no cart/checkout logic. All other routes (Find Your Fit, Product Detail, Cart, etc.) continue to route to the shared "Coming Soon" page.

> **Change from Rev. 1:** the original demo phase covered Home only, with every other page (including Collections and About Us) behind "Coming Soon." The demo now covers three pages because Collections and About Us are where the marketplace pivot is most visible to a reviewer — brand attribution on the product grid, and the rewritten curator narrative — so client sign-off needs to happen on those pages now rather than after backend work begins.

**Success criteria:** Client reviews the live preview of Home, Collections, and About Us and approves (or gives specific revision notes on) the overall visual direction, brand attribution pattern, curator narrative on About Us, section flow, and navbar behavior — before backend or full-site work begins.
