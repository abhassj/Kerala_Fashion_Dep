/**
 * Single source of truth for every route in the app.
 *
 * Route inventory mirrors the PRD §5 site structure. Anything that takes a URL
 * param exposes a builder alongside the pattern so no component hand-builds a
 * path string.
 */
export const PATHS = {
  home: '/',

  collections: '/collections',
  // PRD §7.2: category/subcategory views are addressable via URL params.
  collectionsCategory: '/collections/:category',

  findYourFit: '/find-your-fit',

  // No search page is specified in the PRD site structure. The navbar exposes a
  // Search control (Prada-reference styling), so the route exists and lands on
  // Coming Soon until search is actually scoped.
  search: '/search',
  about: '/about',

  product: '/product/:productId',

  cart: '/cart',
  checkout: '/checkout',
  orderConfirmation: '/order-confirmation/:orderId',

  profile: '/profile',
  profileOrders: '/profile/orders',
  profileAddresses: '/profile/addresses',
  profileWishlist: '/profile/wishlist',

  login: '/login',
  register: '/register',

  privacyPolicy: '/privacy-policy',
  termsOfService: '/terms-of-service',
}

export const buildPath = {
  collectionsCategory: (category) => `/collections/${category}`,
  product: (productId) => `/product/${productId}`,
  orderConfirmation: (orderId) => `/order-confirmation/${orderId}`,
}
