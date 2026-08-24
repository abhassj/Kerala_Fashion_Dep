import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '@/hooks/useMotionPreference'

/** Stagger step between grid items, capped so a long grid doesn't drag (§9). */
const STAGGER_MS = 90
const MAX_STAGGERED_ITEMS = 6

/**
 * Scroll reveal — fade plus translateY(16px → 0) as the element enters the
 * viewport (design doc §9). Reveals once, then stops observing.
 *
 * Content is visible by default and only hidden once the effect has run and an
 * observer is actually watching. That ordering matters: if the JS never runs —
 * a bundle error, an old browser, a blocked script — the page degrades to plain
 * visible content instead of a blank one. An `opacity-0` initial class in the
 * markup would make a broken observer indistinguishable from an empty site.
 *
 * Under `prefers-reduced-motion` nothing is armed at all and the element renders
 * in its final state.
 */
export default function Reveal({ as: Tag = 'div', index = 0, className = '', children, ...rest }) {
  const reduced = usePrefersReducedMotion()
  const [armed, setArmed] = useState(false)
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (reduced) return
    const node = ref.current
    if (!node || typeof IntersectionObserver === 'undefined') return

    // Already on screen at mount (above the fold): skip straight to visible so
    // the first paint isn't a flash of hidden content.
    const rect = node.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.9) {
      setArmed(true)
      setVisible(true)
      return
    }

    setArmed(true)
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [reduced])

  if (reduced || !armed) {
    return (
      <Tag ref={ref} className={className} {...rest}>
        {children}
      </Tag>
    )
  }

  const delay = Math.min(index, MAX_STAGGERED_ITEMS - 1) * STAGGER_MS

  return (
    <Tag
      ref={ref}
      className={`transition-[opacity,transform] duration-700 ease-out ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      } ${className}`}
      style={{ transitionDelay: visible ? `${delay}ms` : '0ms' }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
