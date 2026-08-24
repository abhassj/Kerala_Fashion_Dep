import { useEffect, useState } from 'react'

/**
 * True once the page content has risen far enough to cover the hero.
 *
 * This replaces a fixed "scrolled past 80px" check on pages that have a hero.
 * That number was only ever a proxy for the real question the navbar is asking
 * — *am I still sitting over hero imagery, or over page content?* — and the
 * proxy holds only while the hero scrolls away at the same rate as everything
 * else. Once the hero is pinned it stays on screen for a full viewport, so a
 * pixel threshold flips the bar to its solid state while imagery is still
 * behind it, which is the one state the two-state navbar exists to avoid.
 *
 * Watching a sentinel at the top of the scrolling content answers the real
 * question directly, and works whether the hero is pinned, unpinned, tall,
 * short, or resized mid-session.
 */
export function useHeroPassed(enabled, sentinelId = 'hero-sentinel') {
  const [passed, setPassed] = useState(false)

  useEffect(() => {
    if (!enabled) return

    const sentinel = document.getElementById(sentinelId)
    if (!sentinel) return

    const check = () => {
      // Measure the real navbar rather than assuming its height — it differs
      // between breakpoints, and hardcoding it would reintroduce a magic number
      // of exactly the kind this hook exists to remove.
      const navHeight = document.querySelector('header')?.offsetHeight ?? 64
      setPassed(sentinel.getBoundingClientRect().top <= navHeight)
    }

    check()
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    return () => {
      window.removeEventListener('scroll', check)
      window.removeEventListener('resize', check)
    }
  }, [enabled, sentinelId])

  // Derived rather than reset in the effect: on a page with no hero the answer
  // is always false, and writing that back as state would just be a cascading
  // render for a value we can read straight off the prop.
  return enabled && passed
}
