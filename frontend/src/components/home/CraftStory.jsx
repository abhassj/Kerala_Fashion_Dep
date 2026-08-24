import Reveal from '@/components/ui/Reveal'
import KasavuLine from '@/components/ui/KasavuLine'
import { UnderlineLink } from '@/components/ui/Button'
import { editorialImages } from '@/data/placeholderImages'
import { PATHS } from '@/routes/paths'

/**
 * Kerala craft / brand story teaser (PRD §7.1 §8), linking to About Us.
 *
 * Copy is written from the curator position the marketplace pivot requires
 * (PRD §7.4): we go looking for the weavers, we don't claim to be them.
 *
 * Motion (§9): the photograph pins while the copy scrolls past it. Only from
 * `lg` up — on a short viewport a pinned column has nothing to scroll against
 * and just reads as a stuck image, so below that the two columns stack and
 * behave normally.
 */
export default function CraftStory() {
  return (
    <section
      aria-labelledby="craft-heading"
      className="px-gutter lg:px-gutter-lg py-section lg:py-section-lg"
    >
      <div className="max-w-grid mx-auto grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-24">
        <Reveal className="order-2 lg:order-1 lg:py-24">
          <p className="text-eyebrow text-gold uppercase">Our story</p>
          <h2 id="craft-heading" className="text-h1 font-display text-ink mt-4">
            Where it starts
          </h2>
          <KasavuLine className="mt-6" />

          <p className="text-body-lg text-muted mt-8">
            Every piece we carry starts on a loom somewhere in Kerala — with weavers whose families
            have worked the same craft for generations. We go looking for them, so you don&apos;t
            have to.
          </p>

          <div className="mt-10">
            <UnderlineLink to={PATHS.about}>Read our story</UnderlineLink>
          </div>
        </Reveal>

        <div className="order-1 lg:sticky lg:top-28 lg:order-2">
          <div className="bg-sand aspect-4/5 overflow-hidden">
            <img
              src={editorialImages.craftStory}
              alt="A weaver's hands guiding thread across a handloom"
              width="1000"
              height="1250"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
