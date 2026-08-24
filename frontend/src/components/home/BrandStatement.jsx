import Reveal from '@/components/ui/Reveal'

/**
 * Brand statement strip (PRD §7.1 §2) — one line of copy on a narrow measure
 * with a lot of air around it. The whitespace is the point; resist filling it.
 */
export default function BrandStatement() {
  return (
    <section
      id="brand-statement"
      aria-label="What Kerala Fashion is"
      className="px-gutter lg:px-gutter-lg py-section lg:py-section-xl"
    >
      <Reveal className="max-w-narrow mx-auto text-center">
        <p className="text-h2 font-display text-ink text-balance">
          Kerala Fashion brings together the country&apos;s finest kurti makers under one roof — so
          the only thing you have to choose is what to wear.
        </p>
      </Reveal>
    </section>
  )
}
