import { Link, NavLink } from 'react-router-dom'
import logoInk from '@/assets/logo-ink.png'
import { PATHS } from '@/routes/paths'

const NAV_LINKS = [
  { label: 'Collections', to: PATHS.collections },
  { label: 'Find Your Fit', to: PATHS.findYourFit },
  { label: 'About Us', to: PATHS.about },
]

/**
 * Placeholder Navbar — Phase 0.
 *
 * Renders the brand logo and the primary nav in the design doc's *solid* state
 * only (§6: --kf-bg background, ink text, hairline sand bottom border).
 *
 * PHASE 1 — not built here, on purpose:
 *   - transparent-over-hero state (swap to `@/assets/logo-cream.png`, which
 *     exists for exactly this, plus cream nav text and no background)
 *   - solid-on-scroll transition at ~50–100px, 300–350ms ease
 *   - solid-on-hover trigger for mega-menu legibility
 *   - responsive mobile menu
 *   - gold underline hover on nav links (1px, animates in from left, 250ms)
 *
 * The logo is a two-line stacked lockup, so it needs more height than a
 * single-line wordmark before "TRADITION IN STYLE" becomes legible — worth
 * settling the navbar height (or asking for a horizontal lockup) in Phase 1.
 */
export default function Navbar() {
  return (
    <header className="border-sand bg-bg sticky top-0 z-50 border-b">
      <nav
        aria-label="Primary"
        className="max-w-grid px-gutter lg:px-gutter-lg mx-auto flex items-center justify-between gap-8 py-4"
      >
        <Link to={PATHS.home} className="shrink-0" aria-label="Kerala Fashion — home">
          <img
            src={logoInk}
            alt="Kerala Fashion"
            className="h-12 w-auto sm:h-14"
            width="900"
            height="430"
          />
        </Link>

        <ul className="flex items-center gap-6 lg:gap-8">
          {NAV_LINKS.map(({ label, to }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  [
                    // Gold marks the link as an underline, never as the text colour
                    // itself — gold-on-cream is only ~2.5:1 (design doc §10).
                    'text-button text-ink decoration-gold uppercase underline-offset-8',
                    'transition-colors duration-200 hover:underline',
                    isActive ? 'underline' : '',
                  ].join(' ')
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
