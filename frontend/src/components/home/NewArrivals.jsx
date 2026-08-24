import KasavuLine from '@/components/ui/KasavuLine'
import ProductCard from '@/components/product/ProductCard'
import { UnderlineLink } from '@/components/ui/Button'
import { newArrivals } from '@/data/products'
import { PATHS } from '@/routes/paths'

/**
 * New arrivals carousel (PRD §7.1 §5).
 *
 * Native CSS scroll-snap rather than a carousel library: it is keyboard
 * scrollable and touch-swipeable for free, needs no JavaScript, and adds no
 * dependency. The row is a labelled, focusable region so keyboard users can tab
 * to it and use the arrow keys.
 *
 * Cards use the short "by [Brand]" attribution here — the doc reserves the
 * longer "Sold by" for roomier layouts like the Collections grid (§6.1).
 */
export default function NewArrivals() {
  return (
    <section
      aria-labelledby="new-arrivals-heading"
      className="py-section lg:py-section-lg overflow-hidden"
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

      <div
        role="region"
        aria-label="New arrivals, scrollable"
        tabIndex={0}
        className="focus-visible:outline-gold mt-12 overflow-x-auto pb-4 focus-visible:outline-2 focus-visible:outline-offset-4"
        style={{ scrollSnapType: 'x mandatory', scrollPaddingLeft: '1rem' }}
      >
        <ul className="max-w-grid px-gutter lg:px-gutter-lg mx-auto flex w-max gap-6">
          {newArrivals.map((product, index) => (
            <li
              key={product.id}
              className="w-[260px] shrink-0 sm:w-[300px]"
              style={{ scrollSnapAlign: 'start' }}
            >
              <ProductCard product={product} attribution="short" index={index} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
