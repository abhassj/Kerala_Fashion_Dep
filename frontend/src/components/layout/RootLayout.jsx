import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'

import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { PATHS } from '@/routes/paths'

/** Only Home puts a full-bleed hero behind the navbar. */
const PAGES_WITH_HERO = [PATHS.home]

/** Reset scroll on navigation — a client-side router doesn't do it for you. */
function useScrollToTop(pathname) {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])
}

export default function RootLayout() {
  const { pathname } = useLocation()
  const overHero = PAGES_WITH_HERO.includes(pathname)

  useScrollToTop(pathname)

  return (
    <div className="bg-bg text-ink flex min-h-screen flex-col">
      <a
        href="#main"
        className="bg-gold text-ink text-button focus:ring-ink sr-only px-6 py-3 uppercase focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-100"
      >
        Skip to content
      </a>

      <Navbar overHero={overHero} />

      {/*
        `relative z-10` plus an opaque background is what lets both pinned
        treatments work: the main column is the layer that covers the pinned
        hero above it and the revealed footer below it. Only pages without a
        hero need padding to clear the fixed navbar.
      */}
      <main id="main" className={`bg-bg relative z-10 flex-1 ${overHero ? '' : 'pt-16 lg:pt-20'}`}>
        <Outlet />
      </main>

      {/*
        Footer reveal (§9.2). The footer pins to the bottom of the viewport and
        sits *behind* the main column, so the page appears to slide off it as
        you reach the end rather than the footer scrolling up into view.

        Pure CSS, and deliberately so: the alternative — measuring the footer's
        height in JS and reserving that much margin — reintroduces layout that
        depends on a script having run, which is exactly how you get CLS on a
        slow connection.

        `motion-safe:` gates it: under prefers-reduced-motion the footer is a
        plain block at the end of the document.
      */}
      <div className="z-0 motion-safe:sticky motion-safe:bottom-0">
        <Footer />
      </div>
    </div>
  )
}
