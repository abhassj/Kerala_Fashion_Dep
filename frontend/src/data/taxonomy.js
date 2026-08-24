/**
 * Platform-owned taxonomy (PRD §6). Partner brands do not define their own
 * categories — every product is slotted into this structure.
 */

export const CATEGORIES = [
  { slug: 'premium-wears', label: 'Premium Wears' },
  { slug: 'daily-wears', label: 'Daily Wears' },
  { slug: 'luxury-wears', label: 'Luxury Wears' },
  { slug: 'discounts-deals', label: 'Discounts & Deals' },
]

/**
 * Subcategories are confirmed for Premium and Daily wears only (PRD §6).
 * Luxury wears' structure is still an open decision, and Discounts & Deals is a
 * curated cross-cut rather than a real category — neither takes subcategories.
 */
export const SUBCATEGORIES = [
  { slug: 'kurtis', label: 'Kurtis' },
  { slug: '2-pc-set', label: '2 Pc Set' },
  { slug: '3-pc-set', label: '3 Pc Set' },
  { slug: 'others', label: 'Others' },
]

export const CATEGORIES_WITH_SUBCATEGORIES = ['premium-wears', 'daily-wears']

/**
 * Partner brands. Brand is a cross-cutting attribute, not a category — a single
 * category grid can contain products from any number of brands (PRD §6).
 */
export const BRANDS = [
  { slug: 'studio-kasavu', name: 'Studio Kasavu' },
  { slug: 'anokhi-weaves', name: 'Anokhi Weaves' },
  { slug: 'thari-and-co', name: 'Thari & Co.' },
]

export const SORT_OPTIONS = [
  { value: 'new', label: 'New In' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'popularity', label: 'Popularity' },
]

/** Price bands, in rupees. `max: null` means open-ended. */
export const PRICE_BANDS = [
  { slug: 'under-2000', label: 'Under ₹ 2,000', min: 0, max: 2000 },
  { slug: '2000-3500', label: '₹ 2,000 – ₹ 3,500', min: 2000, max: 3500 },
  { slug: '3500-6000', label: '₹ 3,500 – ₹ 6,000', min: 3500, max: 6000 },
  { slug: 'above-6000', label: 'Above ₹ 6,000', min: 6000, max: null },
]

export const labelFor = (list, slug, key = 'label') =>
  list.find((entry) => entry.slug === slug)?.[key] ?? slug
