/**
 * TEMPORARY placeholder imagery.
 *
 * Every image URL in the app lives here and nowhere else. These are
 * free-licence Unsplash photographs served from the Unsplash CDN, chosen for
 * warm, soft-contrast grading so they sit with the ivory-and-gold palette
 * (design doc §7). They are stand-ins only.
 *
 * PHASE 3: replace with Cloudinary-hosted photography of the real catalogue.
 * When that happens this file becomes a map of Cloudinary public IDs and
 * nothing else in the app needs to change.
 *
 * Known limitation, flagged deliberately: real catalogue photography is meant
 * to be one consistent 4:5 studio crop on a plain backdrop, shot under the same
 * lighting, so a multi-brand grid still reads as one storefront. These borrowed
 * photographs are not that — different backdrops, different light, different
 * distances. The grid is as coherent as placeholders allow, not as coherent as
 * the design intends.
 */

const UNSPLASH = 'https://images.unsplash.com/photo-'

/** Build a CDN URL with explicit dimensions so the crop is consistent. */
function photo(id, { w, h, q = 75 } = {}) {
  const params = new URLSearchParams({ auto: 'format', fit: 'crop', q: String(q), w: String(w) })
  if (h) params.set('h', String(h))
  return `${UNSPLASH}${id}?${params}`
}

/** Product cards are always 4:5 — request that ratio rather than cropping in CSS. */
const product = (id) => photo(id, { w: 800, h: 1000 })

/** Wide editorial crops for full-bleed banners. */
const banner = (id) => photo(id, { w: 2000, h: 1125 })

/** Tall-ish editorial crops for tiles and lookbook panels. */
const editorial = (id, ratio = 1.25) => photo(id, { w: 1000, h: Math.round(1000 * ratio) })

export const productImages = {
  blushTrousers: product('1594633312681-425c7b97ccd1'),
  maroonDress: product('1585487000160-6ebcfceb0d03'),
  creamSkirt: product('1592301933927-35b597393c0a'),
  whiteDress: product('1515372039744-b8f02a3ae446'),
  paleAnarkali: product('1583391733956-3750e0ff4e8b'),
  goldenDress: product('1617019114583-affb34d1b3cd'),
  silkSaree: product('1610030469983-98e550d6193c'),
  roseWall: product('1503342217505-b0a15ec3261c'),
  floralDetail: product('1496747611176-843222e1e57c'),
  whiteShirt: product('1583846783214-7229a91b20ed'),
  knitTexture: product('1509319117193-57bab727e09d'),
  autumnCoat: product('1483985988355-763728e1935b'),
}

export const heroImages = {
  /**
   * Hero still — the first frame of the clip below, so the standing image and
   * the video are the same shot. It shows while the video buffers, when the
   * video fails, and instead of it under `prefers-reduced-motion`. Using an
   * unrelated stock photograph here made the hero visibly jump on load.
   */
  poster: '/hero-poster.jpg',
  /**
   * Placeholder hero footage, served from /public. Not brand material — see
   * components/home/Hero.jsx. Replace this and `poster` together.
   */
  video: '/Hero_video.mp4',
}

export const categoryImages = {
  'premium-wears': editorial('1583846783214-7229a91b20ed'),
  'daily-wears': editorial('1558769132-cb1aea458c5e'),
  'luxury-wears': editorial('1610030469983-98e550d6193c'),
  'discounts-deals': editorial('1445205170230-053b83016050'),
}

export const editorialImages = {
  featuredBanner: banner('1617019114583-affb34d1b3cd'),
  findYourFit: banner('1512436991641-6745cdb1723f'),
  craftStory: editorial('1524292332709-b33366a7f165', 1.1),
  aboutHero: banner('1524292332709-b33366a7f165'),
  aboutTexture: editorial('1509319117193-57bab727e09d', 1.1),
}

export const lookbookImages = [
  editorial('1503342217505-b0a15ec3261c', 1.3),
  editorial('1515372039744-b8f02a3ae446', 1.3),
  editorial('1496747611176-843222e1e57c', 1.3),
]
