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
 * Layout (Phase 1.6): asymmetric bleed — the image column extends to the
 * right viewport edge while the text column stays aligned with the standard
 * 1440px container. The two columns share a 45 / 55 split so the photograph
 * leads. Ivory alternate background gives the section its own footing (§2).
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
      className="bg-ivory py-section lg:py-section-lg overflow-x-clip"
    >
      {/*
        Full-width grid — no max-w-grid, no container padding. The text column
        provides its own left padding via `container-align-left` so it lines up
        with the 1440px container edge. The image column has zero right padding
        and naturally extends to the viewport edge.
      */}
      <div className="grid gap-12 px-gutter lg:grid-cols-[45fr_55fr] lg:gap-0 lg:px-0">
        <Reveal className="order-2 lg:order-1 lg:container-align-left lg:pr-16 lg:py-24 flex flex-col justify-center">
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

        <div className="order-1 lg:order-2 h-full relative">
          <div className="bg-sand aspect-[4/3] overflow-hidden lg:sticky lg:top-28">
            <img
              src={editorialImages.craftStory}
              alt="A traditional wooden handloom in warm sunlight, with colourful patterned textiles being woven"
              width="1200"
              height="900"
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
