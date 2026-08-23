# Kerala Fashion — Product Requirements Document (PRD)

## 1. Project Overview
Kerala Fashion is an ecommerce platform for a women's kurti brand, offering Premium, Daily, and Luxury wear collections alongside curated Discounts & Deals. The goal is a fully functioning, premium-feeling ecommerce website that reflects the brand's positioning and delivers a smooth end-to-end shopping experience — from discovery to checkout.

## 2. Objectives
- Deliver a visually premium, editorial-feeling online store, not a generic catalog-style site
- Enable full ecommerce functionality: browsing, filtering, cart, checkout, order management
- Give the client an easy-to-manage product/admin system for ~150–200 SKUs, with room to grow
- Differentiate from typical ethnic-wear ecommerce through unique interactive discovery (Find Your Fit) and strong visual storytelling (Lookbook, brand story)

## 3. Target Audience
- Women shopping for premium/daily/luxury Indian ethnic wear (kurtis, 2pc/3pc sets)
- Primarily India-based customers (assumption — confirm with client)
- Occasion-driven shoppers (festivals, weddings, daily wear, office wear) — the core insight behind Find Your Fit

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

**Pending decisions** (deferred by client, to revisit before backend/schema finalization — schema is being built to absorb any outcome without rework):
- Luxury wears subcategory structure
- Discounts & Deals mechanism (auto discount-based vs manually curated vs both)
- Size-wise stock tracking (per-size inventory vs single stock count)
- Payment gateway — assumed Razorpay (India-based), to confirm
- Admin panel — embedded in main app vs standalone app

## 7. Page-Level Requirements

### 7.1 Home Page
Purpose: aesthetic brand showcase + primary entry point into shopping.

Section order:
1. **Hero** — full-bleed autoplay looped video, logo + tagline overlay, scroll cue, overlaid CTA links (e.g. "Shop Premium Wears" / "Shop Daily Wears")
2. **Brand statement strip** — single line of brand copy, generous whitespace
3. **Category tiles** — 4 large visual tiles (Premium / Daily / Luxury / Discounts & Deals), image + label, hover state
4. **Featured collection banner** — full-width editorial image + short copy + CTA
5. **New Arrivals / Bestsellers carousel** — horizontally scrollable product cards
6. **Lookbook strip** — 2–3 editorial styled shots with "Shop this Look" tags
7. **Find Your Fit teaser banner** — visual CTA into the quiz page
8. **Kerala craft / brand story teaser** — short paragraph + photo, links to About Us
9. **Footer** — nav links, social icons, Privacy/Terms, contact basics

**Navbar behavior (site-wide, most visible on Home):**
- Transparent background, light text/logo when at top of page over the hero
- Smooth transition to solid white/light background + dark text on scroll (~50–100px threshold)
- Also triggers the solid state on hover/focus (e.g. opening a mega-menu) even before scrolling, to keep menu text legible

### 7.2 Collections Page
- All 4 main categories, with subcategory filtering (Kurtis / 2 Pc Set / 3 Pc Set / Others) under Premium & Daily wears
- Filters: price range, fabric, color, size; sort by new/price/popularity
- Product grid with pagination or infinite scroll (TBD)
- Category and subcategory views addressable via URL params

### 7.3 Find Your Fit Page
- Step-based interactive quiz:
  1. Occasion (Wedding guest / Festive-Pooja / Office & daily / Casual outing / Engagement or reception)
  2. Comfort preference (Fitted & sleek / Flowy & relaxed / Statement & bold)
  3. Color mood (visual swatches: pastels / jewel tones / earthy neutrals / bold prints)
  4. Budget range
- Optional festival quick-start entry points (Onam, Vishu, Eid, wedding season)
- Results: curated product grid mapped to existing product filters
- Optional: "Styled looks for [occasion]" editorial section at end of results

### 7.4 About Us Page
- Brand story / Kerala craft narrative (fabric sourcing, tailoring, brand values), photography-led
- Contact details/form folded into this page (rather than a standalone Contact page, unless client requests otherwise)

### 7.5 Product Detail Page
- Image gallery (Cloudinary-hosted, zoom/carousel)
- Product info: name, price, discount (if any), fabric, color, size selector
- Add to cart / wishlist actions
- Basic size & fit guidance
- Related products

### 7.6 Cart / Checkout / Order Confirmation
- Cart: item list, quantity update, remove, subtotal
- Checkout: address entry/selection, payment method, order summary
- Payment: gateway integration (Razorpay assumed)
- Order confirmation: summary + order number

### 7.7 Profile
- Order history, saved addresses, wishlist

### 7.8 Auth
- Login / Register (email/phone-based, method TBD)

### 7.9 Legal
- Privacy Policy, Terms of Service

## 8. Design Requirements
- Premium, editorial visual language — inspired by luxury fashion ecommerce references (e.g. Prada): full-bleed imagery/video, generous whitespace, minimal over dense
- Brand color palette, fonts, and visual references supplied by client, applied from the demo stage onward
- Fully responsive across mobile, tablet, desktop (ethnic-wear ecommerce in India skews mobile-heavy — confirm priority with client)

## 9. Non-Functional Requirements
- **Performance:** optimized image delivery via Cloudinary (responsive sizes, lazy loading)
- **SEO:** clean URLs, meta tags, semantic markup on category/product pages
- **Security:** hashed passwords/JWT auth, HTTPS, secure payment handling
- **Scalability:** architecture supports current 150–200 SKU catalog with headroom to grow

## 10. Demo Phase Success Criteria
Client reviews the live homepage preview and approves (or gives specific revision notes on) the overall visual direction, hero treatment, section flow, and navbar behavior — before backend or full-site work begins.
