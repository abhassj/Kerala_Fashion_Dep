/**
 * Indian rupee formatting: `₹ 2,450` — space after the symbol, lakh-style
 * grouping from the en-IN locale.
 */
const rupees = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 })

export function formatPrice(amount) {
  return `₹ ${rupees.format(amount)}`
}

/** Whole-percent discount, or null when the product isn't on sale. */
export function discountPercent(price, originalPrice) {
  if (!originalPrice || originalPrice <= price) return null
  return Math.round(((originalPrice - price) / originalPrice) * 100)
}

export const slugify = (value) =>
  value
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
