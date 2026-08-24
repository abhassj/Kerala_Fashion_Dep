import { CATEGORIES, SUBCATEGORIES } from '@/data/taxonomy'

/**
 * Category and subcategory tab rows.
 *
 * Modelled on the reference site's flat text navigation: no pills, no boxes,
 * the active item marked by a gold rule underneath. Gold is a boundary marker
 * here, never the label colour, which keeps every label at full ink contrast
 * (§10).
 */
function TabRow({ items, value, onChange, allLabel, label }) {
  return (
    <ul aria-label={label} className="flex flex-wrap items-center gap-x-8 gap-y-3">
      {[{ slug: '', label: allLabel }, ...items].map((item) => {
        const active = value === item.slug
        return (
          <li key={item.slug || 'all'}>
            <button
              type="button"
              onClick={() => onChange(item.slug)}
              aria-current={active ? 'true' : undefined}
              className={`text-button focus-visible:outline-gold relative py-2 uppercase transition-opacity duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 ${
                active ? 'text-ink' : 'text-muted hover:text-ink'
              }`}
            >
              {item.label}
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
  )
}

export default function CategoryTabs({
  category,
  subcategory,
  supportsSubcategories,
  onCategoryChange,
  onSubcategoryChange,
}) {
  return (
    <div className="border-sand border-b">
      <nav aria-label="Product categories" className="pb-1">
        <TabRow
          label="Categories"
          items={CATEGORIES}
          value={category}
          onChange={onCategoryChange}
          allLabel="View all"
        />
      </nav>

      {/*
        Subcategories are confirmed for Premium and Daily wears only (PRD §6),
        so the row simply isn't there for the other two.
      */}
      {supportsSubcategories ? (
        <nav aria-label="Subcategories" className="pt-2 pb-3">
          <TabRow
            label="Subcategories"
            items={SUBCATEGORIES}
            value={subcategory}
            onChange={onSubcategoryChange}
            allLabel="All types"
          />
        </nav>
      ) : null}
    </div>
  )
}
