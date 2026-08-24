import { Link } from 'react-router-dom'

import { PATHS } from '@/routes/paths'

/**
 * Home / Collections / [Category].
 *
 * A real ordered list inside a labelled nav, so it reads as a hierarchy rather
 * than a row of links. The current page is marked with `aria-current` and is
 * not a link — you don't link to where you already are.
 */
export default function Breadcrumb({ category }) {
  const trail = [
    { label: 'Home', to: PATHS.home },
    category ? { label: 'Collections', to: PATHS.collections } : { label: 'Collections' },
    category ? { label: category } : null,
  ].filter(Boolean)

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {trail.map((crumb, index) => {
          const last = index === trail.length - 1
          return (
            <li key={crumb.label} className="flex items-center gap-2">
              {crumb.to ? (
                <Link
                  to={crumb.to}
                  className="text-eyebrow text-muted hover:text-ink focus-visible:outline-gold uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span
                  aria-current={last ? 'page' : undefined}
                  className="text-eyebrow text-ink uppercase"
                >
                  {crumb.label}
                </span>
              )}
              {!last ? (
                <span aria-hidden="true" className="text-muted text-eyebrow">
                  /
                </span>
              ) : null}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
