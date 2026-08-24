import { useId, useState } from 'react'

import KasavuLine from '@/components/ui/KasavuLine'
import Icon from '@/components/ui/Icon'
import ProductCard from '@/components/product/ProductCard'
import Reveal from '@/components/ui/Reveal'
import CategoryTabs from '@/components/collections/CategoryTabs'
import FilterPanel from '@/components/collections/FilterPanel'
import ActiveFilters from '@/components/collections/ActiveFilters'
import EmptyState from '@/components/collections/EmptyState'
import { useCollectionFilters } from '@/hooks/useCollectionFilters'
import { CATEGORIES, SORT_OPTIONS, labelFor } from '@/data/taxonomy'

/**
 * Collections (PRD §7.2).
 *
 * All filter and sort state lives in the URL, so a filtered view is shareable
 * and survives a refresh — see useCollectionFilters.
 */
export default function Collections() {
  const filters = useCollectionFilters()
  const [panelOpen, setPanelOpen] = useState(false)
  const panelId = useId()
  const sortId = useId()

  const { results, category } = filters
  const heading = category ? labelFor(CATEGORIES, category) : 'Collections'

  return (
    <div className="px-gutter lg:px-gutter-lg py-section-sm lg:py-section">
      <div className="max-w-grid mx-auto">
        <header>
          <p className="text-eyebrow text-gold uppercase">Shop</p>
          <h1 className="text-h1 font-display text-ink mt-4">{heading}</h1>
          <KasavuLine className="mt-6" />
        </header>

        <div className="mt-12">
          <CategoryTabs
            category={filters.category}
            subcategory={filters.subcategory}
            supportsSubcategories={filters.supportsSubcategories}
            onCategoryChange={filters.setCategory}
            onSubcategoryChange={filters.setSubcategory}
          />

          <div className="border-sand flex flex-wrap items-center justify-between gap-4 border-b py-5">
            <p aria-live="polite" className="text-eyebrow text-muted uppercase">
              {results.length} {results.length === 1 ? 'Product' : 'Products'}
            </p>

            <div className="flex items-center gap-8">
              <button
                type="button"
                onClick={() => setPanelOpen((open) => !open)}
                aria-expanded={panelOpen}
                aria-controls={panelId}
                className="text-button text-ink focus-visible:outline-gold flex items-center gap-2 uppercase focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                Filters
                {filters.activeCount > 0 ? <span>({filters.activeCount})</span> : null}
                <Icon
                  name="chevronDown"
                  className={`h-4 w-4 transition-transform duration-200 ${panelOpen ? 'rotate-180' : ''}`}
                />
              </button>

              <div className="flex items-center gap-2">
                <label htmlFor={sortId} className="text-eyebrow text-muted uppercase">
                  Sort by
                </label>
                <select
                  id={sortId}
                  value={filters.sort}
                  onChange={(event) => filters.setSort(event.target.value)}
                  className="text-button border-sand text-ink focus:border-gold focus-visible:outline-gold cursor-pointer border-b bg-transparent py-1 pr-6 uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {panelOpen ? (
            <FilterPanel
              id={panelId}
              selected={filters.selected}
              priceBand={filters.priceBand}
              activeCount={filters.activeCount}
              onToggle={filters.toggleValue}
              onPriceChange={filters.setPriceBand}
              onClearAll={filters.clearAll}
            />
          ) : null}

          <ActiveFilters
            selected={filters.selected}
            priceBand={filters.priceBand}
            onToggle={filters.toggleValue}
            onPriceChange={filters.setPriceBand}
          />
        </div>

        {results.length === 0 ? (
          <div className="mt-16">
            <EmptyState onClearAll={filters.clearAll} />
          </div>
        ) : (
          <>
            {/*
              Each ProductCard titles itself with an h3. Without a heading for
              the grid as a whole the document jumps h1 -> h3, which is a real
              structural gap for anyone navigating by headings. The grid is
              visually self-evident, so the label is screen-reader only.
            */}
            <h2 className="sr-only">Products</h2>
            <ul className="mt-14 grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
              {results.map((product, index) => (
                <Reveal as="li" key={product.id} index={index}>
                  <ProductCard product={product} index={index} />
                </Reveal>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  )
}
