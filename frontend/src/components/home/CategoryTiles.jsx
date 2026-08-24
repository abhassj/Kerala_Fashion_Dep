import { Link } from 'react-router-dom'

import Reveal from '@/components/ui/Reveal'
import { CATEGORIES } from '@/data/taxonomy'
import { categoryImages } from '@/data/placeholderImages'
import { PATHS } from '@/routes/paths'

const ALT_TEXT = {
  'premium-wears': 'A premium kurti styled on a model',
  'daily-wears': 'A rail of everyday cotton kurtis in soft neutrals',
  'luxury-wears': 'An occasion drape with gold zari detailing',
  'discounts-deals': 'A rail of discounted pieces in warm tones',
}

/**
 * Category tiles (PRD §7.1 §3).
 *
 * Four across on desktop, two on tablet, stacked on mobile. The label sits
 * *below* the image rather than over it — captions under flat imagery, the way
 * the Prada reference does it, so nothing has to fight the photograph for
 * legibility and no scrim is needed.
 */
export default function CategoryTiles() {
  return (
    <section aria-labelledby="categories-heading" className="px-gutter lg:px-gutter-lg">
      <h2 id="categories-heading" className="sr-only">
        Shop by category
      </h2>

      <ul className="max-w-grid mx-auto grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {CATEGORIES.map((category, index) => (
          <Reveal as="li" key={category.slug} index={index}>
            <Link
              to={`${PATHS.collections}?category=${category.slug}`}
              className="group focus-visible:outline-gold block focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              <div className="bg-sand aspect-4/5 overflow-hidden">
                <img
                  src={categoryImages[category.slug]}
                  alt={ALT_TEXT[category.slug]}
                  width="1000"
                  height="1250"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-[400ms] ease-out motion-safe:group-hover:scale-[1.04]"
                />
              </div>

              <h3 className="text-h3 font-display text-ink mt-5">{category.label}</h3>
              <p className="text-eyebrow text-muted mt-2 uppercase">Shop now</p>
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
