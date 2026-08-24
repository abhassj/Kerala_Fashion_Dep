import { Link } from 'react-router-dom'

import { KasavuDivider } from '@/components/ui/KasavuLine'
import { CATEGORY_LINKS, LEGAL_LINKS, PRIMARY_LINKS } from '@/components/layout/navLinks'
import { PATHS } from '@/routes/paths'
import logoCream from '@/assets/logo-cream.png'

/**
 * Site footer — design doc §6: ink ground, cream text, gold link hover, with
 * the Kasavu Line divider running full width directly above it (§4, the third
 * and last place the motif is allowed to appear).
 *
 * This is the one spot that uses the full stacked lockup including the tagline;
 * the navbar uses the wordmark-only crop.
 */

const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'Facebook', href: 'https://facebook.com' },
  { label: 'Pinterest', href: 'https://pinterest.com' },
]

const linkClass =
  'text-caption text-cream-on-dark/80 transition-colors duration-200 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold'

export default function Footer() {
  return (
    <>
      <KasavuDivider />

      <footer className="bg-ink text-cream-on-dark">
        <div className="max-w-grid px-gutter lg:px-gutter-lg py-section-sm lg:py-section mx-auto">
          <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div>
              <img
                src={logoCream}
                alt="Kerala Fashion"
                width="900"
                height="430"
                loading="lazy"
                className="h-14 w-auto"
              />
              <p className="text-caption text-cream-on-dark/70 mt-6 max-w-xs">
                A curated marketplace for kurtis, bringing India&apos;s finest makers under one
                roof.
              </p>
            </div>

            <nav aria-labelledby="footer-explore">
              <h2 id="footer-explore" className="text-eyebrow font-body text-gold uppercase">
                Explore
              </h2>
              <ul className="mt-5 space-y-3">
                {PRIMARY_LINKS.map(({ label, to }) => (
                  <li key={to}>
                    <Link to={to} className={linkClass}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-labelledby="footer-shop">
              <h2 id="footer-shop" className="text-eyebrow font-body text-gold uppercase">
                Shop
              </h2>
              <ul className="mt-5 space-y-3">
                {CATEGORY_LINKS.map(({ label, to }) => (
                  <li key={to}>
                    <Link to={to} className={linkClass}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className="text-eyebrow font-body text-gold uppercase">Contact</h2>
              <address className="text-caption text-cream-on-dark/80 mt-5 space-y-3 not-italic">
                <p>Kochi, Kerala, India</p>
                <p>
                  <a href="mailto:hello@keralafashion.in" className={linkClass}>
                    hello@keralafashion.in
                  </a>
                </p>
                <p>
                  <a href="tel:+914841234567" className={linkClass}>
                    +91 484 123 4567
                  </a>
                </p>
              </address>

              <ul className="mt-6 flex flex-wrap gap-4">
                {SOCIAL_LINKS.map(({ label, href }) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noreferrer noopener" className={linkClass}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-cream-on-dark/15 mt-16 flex flex-col gap-4 border-t pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-caption text-cream-on-dark/60">
              © {new Date().getFullYear()} Kerala Fashion. All rights reserved.
            </p>
            <ul className="flex flex-wrap gap-6">
              {LEGAL_LINKS.map(({ label, to }) => (
                <li key={to}>
                  <Link to={to} className={linkClass}>
                    {label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to={PATHS.about} className={linkClass}>
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </>
  )
}
