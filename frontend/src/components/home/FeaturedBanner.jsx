import { KasavuCorner } from '@/components/ui/KasavuLine'
import { UnderlineLink } from '@/components/ui/Button'
import { editorialImages } from '@/data/placeholderImages'
import { PATHS } from '@/routes/paths'

/**
 * Featured collection banner (PRD §7.1 §4).
 *
 * The second of the three places the Kasavu Line is allowed to appear (§4):
 * corner brackets at the top-left and bottom-right only, deliberately not a
 * closed box.
 */
export default function FeaturedBanner() {
  return (
    <section aria-labelledby="featured-heading" className="relative">
      <div className="relative min-h-[70svh] overflow-hidden lg:min-h-[80svh]">
        <img
          src={editorialImages.featuredBanner}
          alt="An ivory anarkali with gold thread work, photographed in late afternoon light"
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
          decoding="async"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/25 to-transparent"
        />

        <KasavuCorner position="top-left" />
        <KasavuCorner position="bottom-right" />

        <div className="max-w-grid px-gutter lg:px-gutter-lg relative mx-auto flex min-h-[70svh] items-center lg:min-h-[80svh]">
          <div className="max-w-lg">
            <p className="text-eyebrow text-cream-on-dark/90 uppercase">The Onam Edit</p>
            <h2 id="featured-heading" className="text-h1 font-display text-cream-on-dark mt-5">
              Gold at the edges, quiet everywhere else
            </h2>
            <p className="text-body-lg text-cream-on-dark/85 mt-6">
              Kasavu borders on handloom cotton, from three of the studios we work with most
              closely.
            </p>
            <div className="mt-10">
              <UnderlineLink to={`${PATHS.collections}?category=premium-wears`} tone="dark">
                View the edit
              </UnderlineLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
