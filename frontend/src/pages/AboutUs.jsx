import KasavuLine from '@/components/ui/KasavuLine'
import Reveal from '@/components/ui/Reveal'
import ContactSection from '@/components/about/ContactSection'
import { UnderlineLink } from '@/components/ui/Button'
import { BRANDS } from '@/data/taxonomy'
import { editorialImages } from '@/data/placeholderImages'
import { PATHS } from '@/routes/paths'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

/**
 * About Us (PRD §7.4).
 *
 * This page carries the marketplace repositioning, so the framing is load
 * bearing: Kerala Fashion is the curator, not the manufacturer. The Kerala
 * craft narrative stays, reframed as what we look for in the brands we work
 * with. Nothing on this page claims we weave, tailor or manufacture anything.
 */

const SELECTION_CRITERIA = [
  {
    title: 'The cloth',
    body: 'Handloom cotton, soft mul, silk-blend kasavu. We start with the fabric, because nothing rescues a kurti cut from the wrong cloth.',
  },
  {
    title: 'The hand',
    body: 'Finishing you can feel from the inside out: even seams, honest hems, a lining that lies flat.',
  },
  {
    title: 'The maker',
    body: "Fair terms and long relationships. We work with studios we'd be happy to name — and we do name them, on every product we sell.",
  },
]

export default function AboutUs() {
  useDocumentTitle('About Us')

  return (
    <>
      {/*
        1 — Intro.
        Motion (§9): the photograph pins while the story scrolls beside it. This
        is the most natural fit for the treatment on the whole site — the image
        is the subject the copy is describing, so holding it in place while the
        text moves reads as intent rather than as a trick. `lg` and up only:
        below that a pinned column has nothing to scroll against.

        Layout (Phase 1.6): asymmetric bleed — the image column extends to the
        right viewport edge while the text column stays aligned with the standard
        1440px container. Mirrors the Home craft teaser's pattern. Stays on
        --kf-bg rather than ivory so the alternate background isn't spent twice.
      */}
      <section
        aria-labelledby="about-heading"
        className="py-section lg:py-section-lg overflow-x-clip"
      >
        <div className="grid gap-12 px-gutter lg:grid-cols-[45fr_55fr] lg:gap-0 lg:px-0">
          <div className="order-2 lg:order-1 lg:container-align-left lg:pr-16 lg:py-16 flex flex-col justify-center">
            <p className="text-eyebrow text-gold uppercase">Our story</p>
            <h1 id="about-heading" className="text-h1 font-display text-ink mt-4">
              Tradition, curated
            </h1>
            <KasavuLine className="mt-6" />

            <div className="text-body-lg text-muted max-w-narrow mt-10 space-y-6">
              <p>
                Kerala Fashion began with a simple frustration: the best kurtis in the country were
                being made by people almost no one had heard of. Small studios. Family workshops.
                Weavers weaving the way their grandmothers did. Beautiful work, and no way to find
                it.
              </p>
              <p>
                So we built a place for it. We seek out the makers, we look closely at what they
                produce, and we bring the ones worth your attention here — under one roof, with
                their names on their work.
              </p>
            </div>
          </div>

          <div className="order-1 lg:order-2 h-full relative">
            <div className="bg-sand aspect-[4/3] overflow-hidden lg:sticky lg:top-20">
              <img
                src={editorialImages.craftStory}
                alt="A traditional wooden handloom in warm sunlight, thread running across the frame"
                width="1200"
                height="900"
                className="h-full w-full object-cover"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2 — What we look for */}
      <section
        aria-labelledby="criteria-heading"
        className="px-gutter lg:px-gutter-lg py-section lg:py-section-lg"
      >
        <div className="max-w-grid mx-auto">
          <div className="max-w-narrow">
            <p className="text-eyebrow text-gold uppercase">Selection</p>
            <h2 id="criteria-heading" className="text-h1 font-display text-ink mt-4">
              What we look for
            </h2>
            <KasavuLine className="mt-6" />
          </div>

          <ul className="mt-16 grid gap-12 md:grid-cols-3 md:gap-8 lg:gap-16">
            {SELECTION_CRITERIA.map((criterion, index) => (
              <Reveal as="li" key={criterion.title} index={index}>
                <h3 className="text-h3 font-display text-ink">{criterion.title}</h3>
                <p className="text-body text-muted mt-4">{criterion.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 3 — Partner brands */}
      <section
        aria-labelledby="brands-heading"
        className="bg-ink text-cream-on-dark px-gutter lg:px-gutter-lg py-section lg:py-section-lg"
      >
        <div className="max-w-narrow mx-auto text-center">
          <p className="text-eyebrow text-gold uppercase">The makers</p>
          <h2 id="brands-heading" className="text-h1 font-display text-cream-on-dark mt-4">
            Whose work you&apos;re buying
          </h2>

          <p className="text-body-lg text-cream-on-dark/80 mt-8">
            Kerala Fashion is a marketplace, not a label. Every piece here was made by one of the
            studios below, and every product page says so.
          </p>

          <ul className="mt-14 flex flex-col items-center gap-8 sm:flex-row sm:justify-center sm:gap-16">
            {BRANDS.map((brand) => (
              <li key={brand.slug}>
                <p className="text-h3 font-display text-cream-on-dark">{brand.name}</p>
              </li>
            ))}
          </ul>

          <div className="mt-14">
            <UnderlineLink to={PATHS.collections} tone="dark">
              See their work
            </UnderlineLink>
          </div>
        </div>
      </section>

      {/* 4 — Contact */}
      <ContactSection />
    </>
  )
}
