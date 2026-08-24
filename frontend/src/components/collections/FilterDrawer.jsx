import { useEffect, useRef } from 'react'

import Icon from '@/components/ui/Icon'
import Button from '@/components/ui/Button'
import { BRANDS, PRICE_BANDS, SORT_OPTIONS } from '@/data/taxonomy'
import { COLORS, FABRICS, SIZES } from '@/data/products'

/**
 * A checkbox/radio filter group.
 *
 * Real inputs, visually restyled — not divs pretending to be controls. Keyboard
 * operation, the accessibility tree and form semantics all stay intact for
 * free. Corners square (§5); the checked state is an ink fill, since a gold
 * fill at this size would read as a gold block (§2).
 */
function FilterGroup({ legend, type, name, options, selected, onToggle }) {
  return (
    <fieldset className="border-sand border-t pt-6">
      <legend className="text-eyebrow text-muted px-0 uppercase">{legend}</legend>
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
                  className={`border-sand peer-focus-visible:outline-gold flex h-4 w-4 shrink-0 items-center justify-center rounded-xs border transition-colors duration-200 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 ${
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

/**
 * Filter & Sort drawer, sliding in from the right on every breakpoint.
 *
 * Presentation only — every filter still reads and writes the same URL params
 * through `useCollectionFilters`, so shareable links and refresh survival are
 * unchanged by moving the controls in here.
 *
 * Focus is trapped while open, Escape closes, focus returns to the trigger
 * (handled by the page), and background scroll is locked.
 */
export default function FilterDrawer({ open, onClose, filters }) {
  const panelRef = useRef(null)
  const closeButtonRef = useRef(null)

  useEffect(() => {
    if (!open) return

    closeButtonRef.current?.focus()
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key !== 'Tab') return

      const focusable = panelRef.current?.querySelectorAll(
        'button:not([disabled]), input:not([disabled]), a[href]',
      )
      if (!focusable?.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = overflow
    }
  }, [open, onClose])

  return (
    <>
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 z-60 bg-black/40 transition-opacity duration-[400ms] ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      {/*
        `invisible` when closed keeps the drawer's controls out of the tab order
        while still letting it animate — a translated-but-visible panel stays
        focusable, so keyboard users would tab into an off-screen filter panel.
      */}
      <div
        ref={panelRef}
        id="filter-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Filter and sort"
        aria-hidden={!open}
        className={`bg-bg fixed inset-y-0 right-0 z-70 flex w-full max-w-[420px] flex-col transition-[transform,visibility] duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
          open ? 'visible translate-x-0' : 'invisible translate-x-full'
        }`}
      >
        <div className="border-sand px-gutter lg:px-gutter-lg flex h-16 shrink-0 items-center justify-between border-b lg:h-20">
          <h2 className="text-eyebrow text-ink uppercase">Filter &amp; Sort</h2>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="focus-visible:outline-gold text-ink -mr-2 p-2 focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <Icon name="close" className="h-6 w-6" />
            <span className="sr-only">Close filters</span>
          </button>
        </div>

        <div className="px-gutter lg:px-gutter-lg flex-1 space-y-8 overflow-y-auto py-8">
          <FilterGroup
            legend="Sort by"
            type="radio"
            name="sort"
            options={SORT_OPTIONS.map((option) => ({ value: option.value, label: option.label }))}
            selected={[filters.sort]}
            onToggle={filters.setSort}
          />
          <FilterGroup
            legend="Brand"
            type="checkbox"
            name="brand"
            options={BRANDS.map((brand) => ({ value: brand.slug, label: brand.name }))}
            selected={filters.selected.brand}
            onToggle={(value) => filters.toggleValue('brand', value)}
          />
          <FilterGroup
            legend="Price"
            type="radio"
            name="price"
            options={PRICE_BANDS.map((band) => ({ value: band.slug, label: band.label }))}
            selected={filters.priceBand ? [filters.priceBand] : []}
            onToggle={filters.setPriceBand}
          />
          <FilterGroup
            legend="Fabric"
            type="checkbox"
            name="fabric"
            options={FABRICS.map((fabric) => ({ value: fabric, label: fabric }))}
            selected={filters.selected.fabric}
            onToggle={(value) => filters.toggleValue('fabric', value)}
          />
          <FilterGroup
            legend="Colour"
            type="checkbox"
            name="color"
            options={COLORS.map((color) => ({ value: color, label: color }))}
            selected={filters.selected.color}
            onToggle={(value) => filters.toggleValue('color', value)}
          />
          <FilterGroup
            legend="Size"
            type="checkbox"
            name="size"
            options={SIZES.map((size) => ({ value: size, label: size }))}
            selected={filters.selected.size}
            onToggle={(value) => filters.toggleValue('size', value)}
          />
        </div>

        <div className="border-sand px-gutter lg:px-gutter-lg flex shrink-0 items-center gap-4 border-t py-5">
          <Button variant="primary" onClick={onClose} className="flex-1">
            Show {filters.results.length} {filters.results.length === 1 ? 'product' : 'products'}
          </Button>
          {filters.activeCount > 0 ? (
            <button
              type="button"
              onClick={filters.clearAll}
              className="text-button text-ink decoration-gold focus-visible:outline-gold uppercase underline underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              Clear all
            </button>
          ) : null}
        </div>
      </div>
    </>
  )
}
