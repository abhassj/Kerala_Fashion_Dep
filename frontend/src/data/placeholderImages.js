/**
 * TEMPORARY placeholder imagery.
 *
 * Every image URL in the app lives here and nowhere else. These are
 * free-licence photographs served from their own CDNs, chosen for warm,
 * soft-contrast grading so they sit with the ivory-and-gold palette
 * (design doc §7). They are stand-ins only.
 *
 * Two sources: Pexels for anything showing a garment we claim to sell (product
 * cards, lookbook), because it actually has Indian ethnic wear; Unsplash for
 * the remaining scene-setting editorial. Both are free to use commercially
 * without attribution, though crediting the photographer is good manners if any
 * of this survives to production — which it should not.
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

/**
 * Pexels CDN. Same idea as `photo`, different host and query contract.
 * `cs=tinysrgb` is Pexels' colour-managed pipeline; without it the CDN can hand
 * back a wider gamut than the rest of the page and the warm tones drift.
 */
function pexels(id, { w, h } = {}) {
  const params = new URLSearchParams({
    auto: 'compress',
    cs: 'tinysrgb',
    fit: 'crop',
    w: String(w),
  })
  if (h) params.set('h', String(h))
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?${params}`
}

/** Product cards are always 4:5 — request that ratio rather than cropping in CSS. */
const product = (id) => pexels(id, { w: 800, h: 1000 })

/** Wide editorial crops for full-bleed banners. */
const banner = (id) => photo(id, { w: 2000, h: 1125 })

/** Tall-ish editorial crops for tiles and lookbook panels. */
const editorial = (id, ratio = 1.25) => photo(id, { w: 1000, h: Math.round(1000 * ratio) })

export const productImages = {
  // Every one of these is an actual kurti, kurta set or anarkali. The previous
  // set was generic Western fashion, which read as a different shop entirely
  // once it sat under names like "Kasavu Border Straight Kurti".
  ivoryChikankari: product('28512776'), // white chikankari kurti, warm ochre wall
  sandKurtaSet: product('20407233'), // cream kurta set with dupatta, soft backdrop
  roseFloralSet: product('20690519'), // floral three piece with dupatta
  maroonOccasion: product('20777176'), // deep red embroidered kurta + dupatta
  oliveKurta: product('27776004'), // olive kurta with a rust dupatta
  indigoDrape: product('34673508'), // deep indigo anarkali, flowing drape
  mustardAjrakh: product('28213774'), // Ajrakh block-printed kurta
  ivoryPleatedSet: product('36634909'), // white chikankari two piece, indoors
  mochaLayering: product('34933671'), // mocha kurta with dupatta
  roseChikankari: product('15996675'), // rose printed kurti, full length, garden
  goldAnarkali: product('5922737'), // peach-gold anarkali, full length
  indigoEveryday: product('13178920'), // blue everyday kurti, garden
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

  /**
   * Find Your Fit — woman choosing clothes from a rack, warm neutral tones,
   * calm cream-curtain background that survives a dark scrim with text over it.
   * Source: user-provided asset (placed in public/).
   */
  findYourFit: '/find-your-fit.webp',

  /**
   * Craft story / About Us intro — traditional wooden handloom in warm sunlight
   * with patterned textiles being woven. Replaces the power-loom stock photo
   * that contradicted the artisan-curation narrative. Same image shared between
   * the Home teaser and the About Us intro (the story is the same story).
   * Source: user-provided asset (placed in public/).
   */
  craftStory: '/our-story.jpg',
  aboutHero: '/our-story.jpg',

  aboutTexture: editorial('1509319117193-57bab727e09d', 1.1),
}

export const lookbookImages = [
  // Editorial crops, and kurtis for the same reason as above — these sit on the
  // Home page directly under copy about Kerala weavers.
  pexels('35521738', { w: 1000, h: 1250 }), // rust chikankari in a doorway
  pexels('28512787', { w: 1000, h: 1250 }), // pistachio chikankari, colonnade
  pexels('34091706', { w: 1000, h: 1250 }), // yellow anarkali mid-turn
]
