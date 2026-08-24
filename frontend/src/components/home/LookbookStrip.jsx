import { Link } from 'react-router-dom'

import Reveal from '@/components/ui/Reveal'
import KasavuLine from '@/components/ui/KasavuLine'
import { lookbookImages } from '@/data/placeholderImages'
import { PATHS } from '@/routes/paths'

/**
 * Lookbook strip (PRD §7.1 §6) — editorial styled shots, each with a
 * "Shop this Look" tag.
 *
 * The tag uses the New Arrival badge treatment from the doc's Tags & Badges
 * spec (ink fill, cream text) rather than the gold discount treatment: gold is
 * reserved for price-led promotion, and this is navigation.
 */
const LOOKS = [
  {
    title: 'Morning light, Fort Kochi',
    caption: 'Chikankari, worn easy',
    to: `${PATHS.collections}?category=daily-wears`,
    alt: 'Model in a rust chikankari kurti standing in a sunlit doorway',
  },
  {
    title: 'Quiet embroidery',
    caption: 'Fine threadwork, soft colour',
    to: `${PATHS.collections}?category=premium-wears`,
    alt: 'Model in a pale pistachio chikankari kurta beside a colonnade',
  },
  {
    title: 'Festive, not formal',
    caption: 'Anarkali, mid-turn',
    to: `${PATHS.collections}?category=luxury-wears`,
    alt: 'Model in a yellow anarkali caught mid-turn, the skirt flaring out',
  },
]

export default function LookbookStrip() {
  return (
    <section
      aria-labelledby="lookbook-heading"
      className="bg-ivory px-gutter lg:px-gutter-lg py-section lg:py-section-lg"
    >
      <div className="max-w-grid mx-auto">
        <div>
          <p className="text-eyebrow text-gold uppercase">Lookbook</p>
          <h2 id="lookbook-heading" className="text-h1 font-display text-ink mt-4">
            Styled, not staged
          </h2>
          <KasavuLine className="mt-6" />
        </div>

        <ul className="mt-14 grid gap-8 md:grid-cols-3">
          {LOOKS.map((look, index) => (
            <Reveal as="li" key={look.title} index={index}>
              <Link
                to={look.to}
                className="group focus-visible:outline-gold block focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                <div className="bg-sand relative aspect-4/5 overflow-hidden">
                  <img
                    src={lookbookImages[index]}
                    alt={look.alt}
                    width="1000"
                    height="1250"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-[400ms] ease-out motion-safe:group-hover:scale-[1.04]"
                  />
                  <span className="bg-ink text-cream-on-dark text-eyebrow absolute bottom-0 left-0 px-4 py-2 uppercase">
                    Shop this look
                  </span>
                </div>

                <h3 className="text-h3 font-display text-ink mt-5">{look.title}</h3>
                <p className="text-caption text-muted mt-2">{look.caption}</p>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
