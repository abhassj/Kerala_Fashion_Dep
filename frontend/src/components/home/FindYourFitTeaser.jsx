import Button from '@/components/ui/Button'
import { editorialImages } from '@/data/placeholderImages'
import { PATHS } from '@/routes/paths'

/**
 * Find Your Fit teaser (PRD §7.1 §7).
 *
 * The teaser only — the quiz itself is Phase 2, so this currently lands on the
 * Coming Soon page. That is expected for this round.
 */
export default function FindYourFitTeaser() {
  return (
    <section aria-labelledby="find-your-fit-heading" className="relative overflow-hidden">
      <div className="relative min-h-[60svh] lg:min-h-[68svh]">
        <img
          src={editorialImages.findYourFit}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
          decoding="async"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-black/45" />

        <div className="px-gutter lg:px-gutter-lg relative mx-auto flex min-h-[60svh] max-w-2xl flex-col items-center justify-center text-center lg:min-h-[68svh]">
          <p className="text-eyebrow text-cream-on-dark/90 uppercase">Not sure where to start?</p>
          <h2 id="find-your-fit-heading" className="text-h1 font-display text-cream-on-dark mt-5">
            Find your fit
          </h2>
          <p className="text-body-lg text-cream-on-dark/85 mt-6">
            Four questions about the occasion, the cut and the colour you reach for. We&apos;ll
            narrow the catalogue down to the pieces worth your time.
          </p>
          <Button variant="onDark" to={PATHS.findYourFit} className="mt-10">
            Take the quiz
          </Button>
        </div>
      </div>
    </section>
  )
}
