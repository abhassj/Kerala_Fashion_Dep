import KasavuLine from '@/components/ui/KasavuLine'
import ProductScroller from '@/components/product/ProductScroller'
import { UnderlineLink } from '@/components/ui/Button'
import { newArrivals } from '@/data/products'
import { PATHS } from '@/routes/paths'

/**
 * New arrivals row (PRD §7.1 §5).
 *
 * Cards use the short "by [Brand]" attribution here — the doc reserves the
 * longer "Sold by" for roomier layouts like the Collections grid (§6.1).
 */
export default function NewArrivals() {
  return (
    /*
      `overflow-x: clip` (not `hidden`) declares this section as the containment
      boundary for the scrolling row. The row is already a proper scroll
      container, but Chrome still counts its full content width in
      `documentElement.scrollWidth`, which is what gave the page a horizontal
      scrollbar. `clip` stops that without creating a scroll container of its
      own, so `position: sticky` keeps working on descendants — which `hidden`
      would have silently broken.
    */
    <section
      aria-labelledby="new-arrivals-heading"
      className="py-section lg:py-section-lg overflow-x-clip"
    >
      <div className="max-w-grid px-gutter lg:px-gutter-lg mx-auto flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-eyebrow text-gold uppercase">Just In</p>
          <h2 id="new-arrivals-heading" className="text-h1 font-display text-ink mt-4">
            New arrivals
          </h2>
          <KasavuLine className="mt-6" />
        </div>

        <UnderlineLink to={PATHS.collections}>View all</UnderlineLink>
      </div>

      <div className="max-w-grid mx-auto mt-12">
        <ProductScroller products={newArrivals} label="New arrivals" attribution="short" />
      </div>
    </section>
  )
}
