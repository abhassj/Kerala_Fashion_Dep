import KasavuLine from '@/components/ui/KasavuLine'
import { UnderlineLink } from '@/components/ui/Button'
import { PATHS } from '@/routes/paths'

/**
 * 404 (PRD §5.2).
 *
 * Deliberately *not* the Coming Soon page: routes we haven't built yet are a
 * different thing from a URL that doesn't exist, and telling someone a
 * mistyped address is "coming soon" is misleading. The branded treatment lands
 * in Phase 2 alongside the rest of the utility pages.
 */
export default function NotFound() {
  return (
    <section className="px-gutter lg:px-gutter-lg py-section lg:py-section-xl">
      <div className="max-w-narrow mx-auto text-center">
        <p className="text-eyebrow text-gold uppercase">Error 404</p>
        <h1 className="text-h1 font-display text-ink mt-4">This page doesn&apos;t exist</h1>
        <KasavuLine className="mx-auto mt-6" />

        <p className="text-body-lg text-muted mt-8">
          The link may be out of date, or the address may have a typo in it.
        </p>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          <UnderlineLink to={PATHS.home}>Back to home</UnderlineLink>
          <UnderlineLink to={PATHS.collections}>Browse collections</UnderlineLink>
        </div>
      </div>
    </section>
  )
}
