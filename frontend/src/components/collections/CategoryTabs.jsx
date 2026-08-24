import { CATEGORIES } from '@/data/taxonomy'

/**
 * Top-level category row: View all · Premium · Daily · Luxury · Discounts.
 *
 * Flat text navigation with a gold rule marking the active item — no pills, no
 * boxes. Gold is a boundary marker here, never the label colour, which keeps
 * every label at full ink contrast (§10).
 *
 * Subcategories are a separate control (SubcategoryChips) since they only apply
 * under two of the four categories and live in the sticky bar.
 */
export default function CategoryTabs({ category, onCategoryChange }) {
  const options = [{ slug: '', label: 'View all' }, ...CATEGORIES]

  return (
    <nav aria-label="Product categories" className="border-sand border-b">
      <ul className="no-scrollbar flex gap-x-8 overflow-x-auto pb-1">
        {options.map((option) => {
          const active = category === option.slug
          return (
            <li key={option.slug || 'all'} className="shrink-0">
              <button
                type="button"
                onClick={() => onCategoryChange(option.slug)}
                aria-current={active ? 'true' : undefined}
                className={`text-button focus-visible:outline-gold relative py-2 uppercase transition-opacity duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 ${
                  active ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {option.label}
                <span
                  aria-hidden="true"
                  className={`bg-gold absolute bottom-0 left-0 h-px w-full origin-left transition-transform duration-[250ms] ease-out ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
