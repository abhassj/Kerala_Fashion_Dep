import { Link, useParams } from 'react-router-dom'
import { PATHS } from '@/routes/paths'

/**
 * Plain route placeholder — Phase 0 scaffolding only.
 *
 * This is NOT the branded "Coming Soon" page. That is Phase 1 task 2 and will
 * replace this component's usage across every non-Home route. This exists so
 * each stub route resolves to something readable instead of a blank screen.
 */
export default function PagePlaceholder({ title, note }) {
  const params = useParams()
  const paramEntries = Object.entries(params)

  return (
    <section className="max-w-narrow px-gutter py-section lg:px-gutter-lg lg:py-section-lg mx-auto">
      <p className="text-eyebrow text-muted uppercase">Kerala Fashion</p>
      <h1 className="text-h1 font-display text-ink mt-3">{title}</h1>
      <div aria-hidden="true" className="bg-gold mt-6 h-px w-16" />

      {note ? <p className="text-body text-muted mt-8">{note}</p> : null}

      {paramEntries.length > 0 && (
        <dl className="text-caption text-muted border-sand mt-8 border-t pt-4">
          {paramEntries.map(([key, value]) => (
            <div key={key} className="flex gap-2">
              <dt className="text-ink font-semibold">{key}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}

      <p className="text-caption text-muted mt-12">
        <Link to={PATHS.home} className="text-ink decoration-gold underline underline-offset-4">
          Back to Home
        </Link>
      </p>
    </section>
  )
}
