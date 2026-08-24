import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'

import Icon from '@/components/ui/Icon'
import SideMenu from '@/components/layout/SideMenu'
import { UTILITY_LINKS } from '@/components/layout/navLinks'
import { useHeroPassed } from '@/hooks/useHeroPassed'
import { PATHS } from '@/routes/paths'
import logoInk from '@/assets/logo-wordmark-ink.png'
import logoCream from '@/assets/logo-wordmark-cream.png'

/**
 * Global navbar — Prada-style redesign.
 *
 * Left: Menu and Search toggles.
 * Center: Absolutely positioned wordmark.
 * Right: Utility icons.
 */
export default function Navbar({ overHero = false }) {
  // On a page with a hero the bar stays transparent for exactly as long as the
  // hero is behind it — see useHeroPassed for why that replaced a fixed pixel
  // threshold. Pages without a hero are solid from the start.
  const heroPassed = useHeroPassed(overHero)
  const [interacting, setInteracting] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)

  const solid = !overHero || heroPassed || interacting || menuOpen

  // Focus events bubble in React, so one handler on the header covers every
  // control inside it. Ignore focus moving between children of the bar.
  const handleBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false)
  }

  const closeMenu = () => {
    setMenuOpen(false)
    menuButtonRef.current?.focus()
  }

  return (
    <>
      <header
        onMouseEnter={() => setInteracting(true)}
        onMouseLeave={() => setInteracting(false)}
        onFocus={() => setInteracting(true)}
        onBlur={handleBlur}
        className={`fixed inset-x-0 top-0 z-40 border-b transition-[background-color,color,border-color] duration-[320ms] ease-out ${
          solid
            ? 'bg-bg text-ink border-sand'
            : 'text-cream-on-dark border-transparent bg-transparent'
        }`}
      >
        <nav
          aria-label="Primary"
          className="px-gutter lg:px-gutter-lg relative mx-auto flex h-16 w-full max-w-none items-center justify-between lg:h-20"
        >
          {/* Left: Menu & Search */}
          <div className="flex flex-1 items-center gap-6 lg:gap-8">
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="side-menu"
              className="group focus-visible:outline-gold flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              <Icon name="menu" className="h-5 w-5 sm:h-6 sm:w-6" />
              <span className="text-button sr-only uppercase sm:not-sr-only">Menu</span>
            </button>

            <Link
              to={PATHS.search}
              className="group focus-visible:outline-gold flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              <Icon name="search" className="h-5 w-5 sm:h-6 sm:w-6" />
              <span className="text-button sr-only uppercase sm:not-sr-only">Search</span>
            </Link>
          </div>

          {/* Center: wordmark (absolutely centered) */}
          <Link
            to={PATHS.home}
            aria-label="Kerala Fashion — home"
            className="focus-visible:outline-gold absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <span className="relative block h-7 w-[112px] sm:h-8 sm:w-[128px]">
              <img
                src={logoInk}
                alt="Kerala Fashion"
                width="900"
                height="380"
                className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-[320ms] ease-out ${
                  solid ? 'opacity-100' : 'opacity-0'
                }`}
              />
              <img
                src={logoCream}
                alt=""
                aria-hidden="true"
                width="900"
                height="380"
                className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-[320ms] ease-out ${
                  solid ? 'opacity-0' : 'opacity-100'
                }`}
              />
            </span>
          </Link>

          {/* Right: utility icons */}
          <ul className="flex flex-1 items-center justify-end gap-4 sm:gap-6">
            {UTILITY_LINKS.map(({ label, to, icon }) => (
              <li key={to} className={icon === 'user' ? 'hidden sm:block' : undefined}>
                <Link
                  to={to}
                  className="focus-visible:outline-gold block transition-opacity duration-200 hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  <Icon name={icon} className="h-5 w-5 sm:h-6 sm:w-6" />
                  <span className="sr-only">{label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <SideMenu open={menuOpen} onClose={closeMenu} />
    </>
  )
}
