import Icon from '@/components/ui/Icon'
import { BRANDS, PRICE_BANDS, labelFor } from '@/data/taxonomy'

/**
 * Removable chips for whatever is currently narrowing the grid, plus Clear all.
 *
 * Without these, filters set from the URL — a shared link, the back button —
 * are invisible until you open the drawer, so the grid just looks wrong rather
 * than filtered.
 *
 * Each chip names its own facet in the accessible label ("Remove filter:
 * Brand — Studio Kasavu"), because "Remove filter" repeated eight times is
 * useless to anyone listening to the page rather than looking at it.
 */
export default function ActiveFilters({
  selected,
  priceBand,
  onToggle,
  onPriceChange,
  onClearAll,
}) {
  const chips = [
    ...selected.brand.map((slug) => ({
      key: `brand-${slug}`,
      facet: 'Brand',
      label: labelFor(BRANDS, slug, 'name'),
      remove: () => onToggle('brand', slug),
    })),
    ...selected.fabric.map((value) => ({
      key: `fabric-${value}`,
      facet: 'Fabric',
      label: value,
      remove: () => onToggle('fabric', value),
    })),
    ...selected.color.map((value) => ({
      key: `color-${value}`,
      facet: 'Colour',
      label: value,
      remove: () => onToggle('color', value),
    })),
    ...selected.size.map((value) => ({
      key: `size-${value}`,
      facet: 'Size',
      label: value,
      remove: () => onToggle('size', value),
    })),
  ]

  if (priceBand) {
    chips.push({
      key: `price-${priceBand}`,
      facet: 'Price',
      label: labelFor(PRICE_BANDS, priceBand),
      remove: () => onPriceChange(priceBand),
    })
  }

  if (chips.length === 0) return null

  return (
    <div className="flex flex-wrap items-center gap-3">
      <ul aria-label="Active filters" className="flex flex-wrap items-center gap-3">
        {chips.map((chip) => (
          <li key={chip.key}>
            <button
              type="button"
              onClick={chip.remove}
              aria-label={`Remove filter: ${chip.facet} — ${chip.label}`}
              className="border-sand text-caption text-ink hover:border-ink focus-visible:outline-gold flex items-center gap-2 rounded-md border px-3 py-1.5 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <span aria-hidden="true">{chip.label}</span>
              <Icon name="close" className="h-3.5 w-3.5" />
            </button>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={onClearAll}
        className="text-caption text-muted hover:text-ink decoration-gold focus-visible:outline-gold underline underline-offset-4 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        Clear all
      </button>
    </div>
  )
}
