import { useCallback, useEffect, useRef, useState } from 'react'

import Icon from '@/components/ui/Icon'
import ProductCard from '@/components/product/ProductCard'
import { usePrefersReducedMotion } from '@/hooks/useMotionPreference'

/**
 * Horizontally scrollable product row with chevron controls.
 *
 * Native scrolling with CSS scroll-snap is the mechanism; the chevrons only
 * call `scrollBy`. That keeps touch swipe, trackpad and keyboard arrow keys
 * working for free, needs no carousel library, and degrades to a plain
 * scrollable row if the JS fails.
 *
 * Structure note: the `<ul>` is itself the scroll container. An earlier version
 * nested a `width: max-content` list inside a separate scrolling div, and that
 * combination leaked the row's full content width into
 * `document.documentElement.scrollWidth`, giving the whole page a horizontal
 * scrollbar. One element that both scrolls and lays out the flex row cannot do
 * that.
 *
 * No auto-advance, deliberately. Moving products under someone mid-read fights
 * the restraint the design is built on, and anything auto-moving past 5s would
 * need a pause control to satisfy WCAG 2.2.2.
 */

/** Card widths, and the image box height they imply at the 4:5 ratio (§6). */
const CARD = 'w-[260px] sm:w-[300px]'
const IMAGE_BOX = 'h-[325px] sm:h-[375px]'

export default function ProductScroller({ products, label, attribution = 'short' }) {
  const reducedMotion = usePrefersReducedMotion()
  const scrollerRef = useRef(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  const syncArrows = useCallback(() => {
    const el = scrollerRef.current
    if (!el) return
    const maxScroll = el.scrollWidth - el.clientWidth
    setAtStart(el.scrollLeft <= 1)
    // A row that already fits has nowhere to go in either direction.
    setAtEnd(maxScroll <= 1 || el.scrollLeft >= maxScroll - 1)
  }, [])

  useEffect(() => {
    const el = scrollerRef.current
    if (!el) return
    syncArrows()
    el.addEventListener('scroll', syncArrows, { passive: true })
    const observer = new ResizeObserver(syncArrows)
    observer.observe(el)
    return () => {
      el.removeEventListener('scroll', syncArrows)
      observer.disconnect()
    }
  }, [syncArrows])

  const step = (direction) => {
    const el = scrollerRef.current
    if (!el) return
    // Measure a real card plus the real gap rather than hardcoding a pixel
    // value, so the step stays correct at every breakpoint.
    const card = el.querySelector('li')
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0
    const amount = (card?.getBoundingClientRect().width ?? el.clientWidth * 0.8) + gap
    el.scrollBy({ left: direction * amount, behavior: reducedMotion ? 'auto' : 'smooth' })
  }

  /**
   * Bare chevrons — no circle, no fill, no shadow, per §8's line-icon rule and
   * the restraint the reference sets. Disabled arrows dim rather than vanish,
   * so the control doesn't jump position at the ends of the row.
   */
  const arrow = (direction, disabled, name, labelText, side) => (
    <button
      type="button"
      onClick={() => step(direction)}
      disabled={disabled}
      aria-label={labelText}
      className={`text-ink pointer-events-auto absolute ${side} focus-visible:outline-gold bg-bg/70 p-2 backdrop-blur-sm transition-opacity duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 ${
        disabled ? 'pointer-events-none opacity-20' : 'hover:opacity-60'
      }`}
    >
      <Icon name={name} className="h-7 w-7" />
    </button>
  )

  return (
    <div className="relative">
      {/*
        The arrows are centred on the image box, not the whole card — the card
        is taller than its image because of the name/brand/price block, so
        centring on the card would sit them noticeably low.
      */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 z-10 ${IMAGE_BOX} flex items-center justify-between`}
      >
        {arrow(-1, atStart, 'chevronLeft', 'Previous products', 'left-2 lg:left-4')}
        {arrow(1, atEnd, 'chevronRight', 'Next products', 'right-2 lg:right-4')}
      </div>

      {/*
        No `role="region"` here: `region` is not a valid role on `<ul>`, and
        applying it strips the implicit list semantics, which orphans every
        `<li>` from its list parent. The enclosing <section> already carries the
        landmark; the list just needs an accessible name and a tab stop so it
        can be scrolled from the keyboard.
      */}
      <ul
        ref={scrollerRef}
        aria-label={label}
        tabIndex={0}
        className="no-scrollbar px-gutter lg:px-gutter-lg focus-visible:outline-gold flex snap-x snap-mandatory gap-6 overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        {products.map((product, index) => (
          <li key={product.id} className={`${CARD} shrink-0 snap-start`}>
            <ProductCard product={product} attribution={attribution} index={index} />
          </li>
        ))}
      </ul>
    </div>
  )
}
