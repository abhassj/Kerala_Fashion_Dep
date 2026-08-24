import { BRANDS, PRICE_BANDS } from '@/data/taxonomy'
import { COLORS, FABRICS, SIZES } from '@/data/products'

/**
 * A checkbox/radio filter group.
 *
 * Real inputs, visually restyled — not divs pretending to be checkboxes. That
 * keeps keyboard operation, the accessibility tree and form semantics intact
 * for free. Corners stay square (0–2px, §5) and the checked state is a filled
 * ink box, since a gold fill at this size would be a large gold area (§2).
 */
function FilterGroup({ legend, type, name, options, selected, onToggle }) {
  return (
    <fieldset>
      <legend className="text-eyebrow text-muted uppercase">{legend}</legend>
      <ul className="mt-4 space-y-3">
        {options.map((option) => {
          const checked = selected.includes(option.value)
          return (
            <li key={option.value}>
              <label className="group flex cursor-pointer items-center gap-3">
                <input
                  type={type}
                  name={name}
                  checked={checked}
                  onChange={() => onToggle(option.value)}
                  className="peer sr-only"
                />
                <span
                  aria-hidden="true"
                  className={`border-sand peer-focus-visible:outline-gold flex h-4 w-4 shrink-0 items-center justify-center border transition-colors duration-200 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 ${
                    checked ? 'border-ink bg-ink' : 'group-hover:border-ink bg-transparent'
                  }`}
                >
                  {checked ? (
                    <svg viewBox="0 0 10 8" className="text-cream-on-dark h-2 w-2.5" fill="none">
                      <path
                        d="M1 4l2.5 2.5L9 1"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : null}
                </span>
                <span className="text-caption text-ink">{option.label}</span>
              </label>
            </li>
          )
        })}
      </ul>
    </fieldset>
  )
}

export default function FilterPanel({
  id,
  selected,
  priceBand,
  onToggle,
  onPriceChange,
  onClearAll,
  activeCount,
}) {
  return (
    <div id={id} className="border-sand border-b py-10">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
        <FilterGroup
          legend="Brand"
          type="checkbox"
          name="brand"
          options={BRANDS.map((brand) => ({ value: brand.slug, label: brand.name }))}
          selected={selected.brand}
          onToggle={(value) => onToggle('brand', value)}
        />

        <FilterGroup
          legend="Price"
          type="radio"
          name="price"
          options={PRICE_BANDS.map((band) => ({ value: band.slug, label: band.label }))}
          selected={priceBand ? [priceBand] : []}
          onToggle={onPriceChange}
        />

        <FilterGroup
          legend="Fabric"
          type="checkbox"
          name="fabric"
          options={FABRICS.map((fabric) => ({ value: fabric, label: fabric }))}
          selected={selected.fabric}
          onToggle={(value) => onToggle('fabric', value)}
        />

        <FilterGroup
          legend="Colour"
          type="checkbox"
          name="color"
          options={COLORS.map((color) => ({ value: color, label: color }))}
          selected={selected.color}
          onToggle={(value) => onToggle('color', value)}
        />

        <FilterGroup
          legend="Size"
          type="checkbox"
          name="size"
          options={SIZES.map((size) => ({ value: size, label: size }))}
          selected={selected.size}
          onToggle={(value) => onToggle('size', value)}
        />
      </div>

      {activeCount > 0 ? (
        <button
          type="button"
          onClick={onClearAll}
          className="text-button text-ink decoration-gold focus-visible:outline-gold mt-10 uppercase underline underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          Clear all filters
        </button>
      ) : null}
    </div>
  )
}
