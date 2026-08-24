import Icon from '@/components/ui/Icon'
import { BRANDS, PRICE_BANDS, labelFor } from '@/data/taxonomy'

/**
 * Removable chips for whatever is currently filtering the grid.
 *
 * Without these, a filter set in the URL (a shared link, a back-button state)
 * is invisible until you open the panel — so the grid looks wrong rather than
 * filtered.
 */
export default function ActiveFilters({ selected, priceBand, onToggle, onPriceChange }) {
  const chips = [
    ...selected.brand.map((slug) => ({
      key: `brand-${slug}`,
      label: labelFor(BRANDS, slug, 'name'),
      remove: () => onToggle('brand', slug),
    })),
    ...selected.fabric.map((value) => ({
      key: `fabric-${value}`,
      label: value,
      remove: () => onToggle('fabric', value),
    })),
    ...selected.color.map((value) => ({
      key: `color-${value}`,
      label: value,
      remove: () => onToggle('color', value),
    })),
    ...selected.size.map((value) => ({
      key: `size-${value}`,
      label: `Size ${value}`,
      remove: () => onToggle('size', value),
    })),
  ]

  if (priceBand) {
    chips.push({
      key: `price-${priceBand}`,
      label: labelFor(PRICE_BANDS, priceBand),
      remove: () => onPriceChange(priceBand),
    })
  }

  if (chips.length === 0) return null

  return (
    <ul aria-label="Active filters" className="flex flex-wrap items-center gap-3 pt-6">
      {chips.map((chip) => (
        <li key={chip.key}>
          <button
            type="button"
            onClick={chip.remove}
            className="border-sand text-caption text-ink hover:border-ink focus-visible:outline-gold flex items-center gap-2 rounded-md border px-3 py-1.5 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            {chip.label}
            <Icon name="close" className="h-3.5 w-3.5" />
            <span className="sr-only">Remove filter</span>
          </button>
        </li>
      ))}
    </ul>
  )
}
