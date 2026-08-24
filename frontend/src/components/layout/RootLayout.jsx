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
        A page with a hero runs its own imagery up under the transparent navbar,
        so only the pages without one need padding to clear the fixed bar.
      */}
      <main id="main" className={`flex-1 ${overHero ? '' : 'pt-16 lg:pt-20'}`}>
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}
