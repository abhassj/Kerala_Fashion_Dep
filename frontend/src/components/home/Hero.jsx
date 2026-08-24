import Icon from '@/components/ui/Icon'
import { UnderlineLink } from '@/components/ui/Button'
import { heroImages } from '@/data/placeholderImages'
import { usePrefersReducedMotion } from '@/hooks/useMotionPreference'
import { PATHS } from '@/routes/paths'

/**
 * Full-bleed hero (PRD §7.1).
 *
 * The still image is always rendered as the base layer. When brand footage
 * exists, the video sits on top of it and the still becomes the poster — so a
 * failed or slow video never leaves a blank hero. Under `prefers-reduced-motion`
 * the video is not mounted at all.
 *
 * The current clip is placeholder footage, not brand footage — it gets replaced
 * when real material exists. Swap `heroImages.video` and `heroImages.poster`
 * together so the still always matches the first frame of the clip.
 */
export default function Hero() {
  const reducedMotion = usePrefersReducedMotion()
  const showVideo = Boolean(heroImages.video) && !reducedMotion

  return (
    <section className="relative flex min-h-[88svh] items-end overflow-hidden lg:min-h-screen">
      <img
        src={heroImages.poster}
        alt="A woman in an ivory embroidered kurti, dupatta caught in the breeze"
        className="absolute inset-0 h-full w-full object-cover"
        fetchPriority="high"
      />

      {showVideo ? (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={heroImages.video}
          poster={heroImages.poster}
          autoPlay
          loop
          muted
          playsInline
        />
      ) : null}

      {/*
        Scrim only across the lower third where the copy sits, rather than
        dimming the whole photograph — the image should still read as the
        subject, not as a darkened backdrop.
      */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/65 via-black/35 to-transparent"
      />

      <div className="max-w-grid px-gutter lg:px-gutter-lg relative mx-auto w-full pb-24 lg:pb-32">
        <div className="max-w-narrow">
          <p className="text-eyebrow text-cream-on-dark/90 uppercase">Tradition in Style</p>

          <h1 className="text-hero font-display text-cream-on-dark mt-6">
            Woven for the way you live
          </h1>

          <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-6">
            <UnderlineLink to={`${PATHS.collections}?category=premium-wears`} tone="dark">
              Shop Premium Wears
            </UnderlineLink>
            <UnderlineLink to={`${PATHS.collections}?category=daily-wears`} tone="dark">
              Shop Daily Wears
            </UnderlineLink>
          </div>
        </div>
      </div>

      <a
        href="#brand-statement"
        className="text-cream-on-dark/80 focus-visible:outline-gold absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 transition-opacity duration-200 hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        <span className="text-eyebrow uppercase">Scroll</span>
        <Icon name="arrowDown" className="h-5 w-5 motion-safe:animate-bounce" />
        <span className="sr-only">Scroll to content</span>
      </a>
    </section>
  )
}
