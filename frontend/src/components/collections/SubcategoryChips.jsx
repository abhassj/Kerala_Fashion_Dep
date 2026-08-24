import { SUBCATEGORIES } from '@/data/taxonomy'

/**
 * Subcategory row: Kurtis · 2 Pc Set · 3 Pc Set · Others, plus View All.
 *
 * Square corners, not the reference's pills — the design doc's 0–2px radius
 * rule is a hard one, and rounding these would be the fastest way to make the
 * page look like every other storefront (§5).
 *
 * Only rendered under Premium and Daily Wears; the other two categories have no
 * confirmed subcategory structure (PRD §6).
 *
 * Scrolls horizontally on narrow screens with the scrollbar hidden — the chips
 * visibly running past the edge is its own affordance.
 */
export default function SubcategoryChips({ value, onChange }) {
  const options = [{ slug: '', label: 'View All' }, ...SUBCATEGORIES]

  return (
    <ul
      aria-label="Subcategories"
      className="no-scrollbar px-gutter lg:px-gutter-lg -mx-gutter lg:-mx-gutter-lg flex gap-3 overflow-x-auto"
    >
      {options.map((option) => {
        const active = value === option.slug
        return (
          <li key={option.slug || 'all'} className="shrink-0">
            <button
              type="button"
              onClick={() => onChange(option.slug)}
              aria-pressed={active}
              className={`text-button focus-visible:outline-gold rounded-md border px-5 py-2.5 uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 ${
                active
                  ? 'border-ink bg-ink text-cream-on-dark'
                  : 'border-sand text-ink hover:border-gold bg-transparent'
              }`}
            >
              {option.label}
            </button>
          </li>
        )
      })}
    </ul>
  )
}
