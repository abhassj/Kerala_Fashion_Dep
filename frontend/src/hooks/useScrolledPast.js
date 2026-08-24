import { useEffect, useState } from 'react'

/**
 * True once the page has scrolled past `threshold` pixels. Drives the navbar's
 * transparent-to-solid switch (design doc §6, ~80px).
 */
export function useScrolledPast(threshold = 80) {
  const [past, setPast] = useState(() => window.scrollY > threshold)

  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > threshold)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])

  return past
}
