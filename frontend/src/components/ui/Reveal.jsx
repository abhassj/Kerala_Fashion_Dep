import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '@/hooks/useMotionPreference'

/** Stagger step between grid items, capped so a long grid doesn't drag (§9). */
const STAGGER_MS = 90
const MAX_STAGGERED_ITEMS = 6

/**
 * Scroll reveal — fade plus translateY(16px → 0) as the element enters the
 * viewport (design doc §9). Reveals once and then stops observing.
 *
 * Under `prefers-reduced-motion` the content renders in its final state with no
 * transition at all, rather than animating faster.
 */
export default function Reveal({ as: Tag = 'div', index = 0, className = '', children, ...rest }) {
  const reduced = usePrefersReducedMotion()
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (reduced) return
    const node = ref.current
    if (!node) return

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

  if (reduced) {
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
