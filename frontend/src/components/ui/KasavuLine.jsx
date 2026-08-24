/**
 * The Kasavu Line — the one signature motif (design doc §4).
 *
 * A paired gold rule: 1.5px at full measure, with a 1px rule at ~55% width
 * offset left, 4px below. A literal nod to the layered gold border of a kasavu
 * drape.
 *
 * It appears in exactly three places and nowhere else:
 *   1. beneath every H1 / section title
 *   2. on the Featured Collection banner's top-left and bottom-right corners
 *   3. as the divider directly above the footer
 *
 * Always decorative, so always aria-hidden.
 */
export default function KasavuLine({ className = '', width = 'w-24' }) {
  return (
    <span aria-hidden="true" className={`block ${width} ${className}`}>
      <span className="bg-gold block h-[1.5px] w-full" />
      <span className="bg-gold mt-1 block h-px w-[55%]" />
    </span>
  )
}

/**
 * Full-bleed variant used as the divider above the footer, where the rule spans
 * the viewport rather than sitting under a heading.
 */
export function KasavuDivider() {
  return (
    <div aria-hidden="true" className="w-full">
      <span className="bg-gold block h-[1.5px] w-full" />
      <span className="bg-gold mt-1 block h-px w-[55%]" />
    </div>
  )
}

/**
 * Corner bracket for the Featured Collection banner — the paired rule turned
 * into an L. Rendered at the top-left and bottom-right only, never as a full
 * box (§4).
 */
export function KasavuCorner({ position = 'top-left' }) {
  const isTopLeft = position === 'top-left'

  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute ${
        isTopLeft
          ? 'top-6 left-6 lg:top-10 lg:left-10'
          : 'right-6 bottom-6 lg:right-10 lg:bottom-10'
      }`}
    >
      <span className="relative block h-16 w-16 lg:h-24 lg:w-24">
        {/* horizontal paired rule */}
        <span
          className={`bg-gold absolute h-[1.5px] w-full ${isTopLeft ? 'top-0 left-0' : 'bottom-0 left-0'}`}
        />
        <span
          className={`bg-gold absolute h-px w-[55%] ${
            isTopLeft ? 'top-[5px] left-0' : 'right-0 bottom-[5px]'
          }`}
        />
        {/* vertical stroke closing the corner */}
        <span
          className={`bg-gold absolute w-[1.5px] ${isTopLeft ? 'top-0 left-0 h-full' : 'right-0 bottom-0 h-full'}`}
        />
      </span>
    </span>
  )
}
