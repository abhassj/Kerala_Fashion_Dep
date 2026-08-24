/**
 * Responsive sources for product imagery.
 *
 * Product URLs are all built by the same helper in `data/placeholderImages.js`,
 * so they share one shape: a `w=` and `h=` pair in the query string at the 4:5
 * ratio. That lets us derive a srcset by rewriting those two params rather than
 * storing four URLs per product.
 *
 * This matters more than it looks: a card is ~190px wide in the two-up mobile
 * grid, so shipping the 800px source to every viewport meant sending roughly
 * sixteen times the pixels actually painted, which showed up directly in LCP.
 *
 * PHASE 3: Cloudinary does this natively with `w_auto` / `f_auto`, and this
 * helper goes away with the placeholder URLs.
 */

const WIDTHS = [320, 480, 640, 800]

/** Rewrites the width/height pair on a 4:5 product URL. */
function atWidth(url, width) {
  return url
    .replace(/([?&])w=\d+/, `$1w=${width}`)
    .replace(/([?&])h=\d+/, `$1h=${Math.round(width * 1.25)}`)
}

export function productSrcSet(url) {
  if (!url) return undefined
  return WIDTHS.map((width) => `${atWidth(url, width)} ${width}w`).join(', ')
}

/**
 * Rendered card widths, largest first, matching the Collections grid
 * (2-up mobile, 2-up tablet, 3-up desktop capped at the 1440px container) and
 * the fixed-width carousel cards.
 */
export const PRODUCT_SIZES = '(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 48vw'
