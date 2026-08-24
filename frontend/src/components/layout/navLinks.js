import { PATHS } from '@/routes/paths'

/** Primary navigation — PRD §5.1. Shared by the navbar, mobile menu and footer. */
export const PRIMARY_LINKS = [
  { label: 'Collections', to: PATHS.collections },
  { label: 'Find Your Fit', to: PATHS.findYourFit },
  { label: 'About Us', to: PATHS.about },
]

/** Account-area links. Every one of these lands on Coming Soon this phase. */
export const UTILITY_LINKS = [
  { label: 'Wishlist', to: PATHS.profileWishlist, icon: 'heart' },
  { label: 'Account', to: PATHS.login, icon: 'user' },
  { label: 'Bag', to: PATHS.cart, icon: 'bag' },
]

export const LEGAL_LINKS = [
  { label: 'Privacy Policy', to: PATHS.privacyPolicy },
  { label: 'Terms of Service', to: PATHS.termsOfService },
]

/** Shop-by-category links used in the footer column. */
export const CATEGORY_LINKS = [
  { label: 'Premium Wears', to: `${PATHS.collections}?category=premium-wears` },
  { label: 'Daily Wears', to: `${PATHS.collections}?category=daily-wears` },
  { label: 'Luxury Wears', to: `${PATHS.collections}?category=luxury-wears` },
  { label: 'Discounts & Deals', to: `${PATHS.collections}?category=discounts-deals` },
]
