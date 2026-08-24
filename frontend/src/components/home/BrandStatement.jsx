import Reveal from '@/components/ui/Reveal'

/**
 * Brand statement strip (PRD §7.1 §2).
 *
 * Design doc §3 assigns brand copy to Body Large — Manrope, 1.125–1.25rem,
 * weight 400, line-height 1.6. It was previously set in Fraunces at H2 scale,
 * which made it read as a second headline arguing with the hero rather than a
 * quiet statement under it.
 *
 * Nothing accompanies it: no eyebrow, no rule, no Kasavu Line. The section's
 * whole effect is that it is alone on the page with 160px of air above and
 * below it (§5), so resist filling that space.
 */
export default function BrandStatement() {
  return (
    <section
      id="brand-statement"
      aria-label="What Kerala Fashion is"
      className="px-gutter lg:px-gutter-lg py-section lg:py-section-xl"
    >
      <Reveal className="max-w-narrow mx-auto text-center">
        {/*
          No `text-wrap: balance` here. It re-runs line breaking after first
          layout, which nudged the paragraph height and was the entire source of
          Home's remaining CLS (0.0009). At a 680px measure the copy breaks
          cleanly on its own, so balancing bought nothing.
        */}
        <p className="text-body-lg text-ink tracking-[0.01em]">
          Kerala Fashion brings together the country&apos;s finest kurti makers under one roof — so
          the only thing you have to choose is what to wear.
        </p>
      </Reveal>
    </section>
  )
}
