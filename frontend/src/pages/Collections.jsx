import { useRef, useState } from 'react'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

import KasavuLine from '@/components/ui/KasavuLine'
import Icon from '@/components/ui/Icon'
import ProductCard from '@/components/product/ProductCard'
import Reveal from '@/components/ui/Reveal'
import Breadcrumb from '@/components/collections/Breadcrumb'
import CategoryTabs from '@/components/collections/CategoryTabs'
import SubcategoryChips from '@/components/collections/SubcategoryChips'
import FilterDrawer from '@/components/collections/FilterDrawer'
import ActiveFilters from '@/components/collections/ActiveFilters'
import EmptyState from '@/components/collections/EmptyState'
import { useCollectionFilters } from '@/hooks/useCollectionFilters'
import { CATEGORIES, CATEGORY_DESCRIPTIONS, labelFor } from '@/data/taxonomy'

/**
 * Collections (PRD §7.2).
 *
 * All filter and sort state lives in the URL — see `useCollectionFilters`. The
 * controls moved into a drawer in Phase 1.5, but the URL contract did not
 * change: a filtered view is still shareable and still survives a refresh.
 */
export default function Collections() {
  const filters = useCollectionFilters()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const filterButtonRef = useRef(null)

  const { results, category } = filters
  const categoryLabel = category ? labelFor(CATEGORIES, category) : null
  const heading = categoryLabel ?? 'Collections'
  const description = CATEGORY_DESCRIPTIONS[category] ?? CATEGORY_DESCRIPTIONS['']

  useDocumentTitle(heading)

  const closeDrawer = () => {
    setDrawerOpen(false)
    filterButtonRef.current?.focus()
  }

  return (
    <div className="py-section-sm lg:py-section">
      <div className="max-w-grid px-gutter lg:px-gutter-lg mx-auto">
        <Breadcrumb category={categoryLabel} />

        <header className="mt-8">
          <h1 className="text-h1 font-display text-ink">{heading}</h1>
          <KasavuLine className="mt-6" />
          <p className="text-body text-muted max-w-narrow mt-8">{description}</p>
        </header>

        <div className="mt-12">
          <CategoryTabs category={filters.category} onCategoryChange={filters.setCategory} />
        </div>
      </div>

      {/*
        Sticky control bar — the one pinned element on the site that is
        functional rather than atmospheric. It holds the subcategory chips and
        the Filter & Sort trigger against the navbar so you can keep narrowing
        a long grid without scrolling back up. `top` matches the navbar height
        at each breakpoint so the two never overlap.
      */}
      <div className="bg-bg border-sand sticky top-16 z-30 mt-8 border-b lg:top-20">
        <div className="max-w-grid px-gutter lg:px-gutter-lg mx-auto">
          {filters.supportsSubcategories ? (
            <div className="pt-4">
              <SubcategoryChips value={filters.subcategory} onChange={filters.setSubcategory} />
            </div>
          ) : null}

          <div className="flex flex-wrap items-center justify-between gap-4 py-4">
            <p aria-live="polite" className="text-eyebrow text-muted uppercase">
              {results.length} {results.length === 1 ? 'Product' : 'Products'}
            </p>

            <button
              ref={filterButtonRef}
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              aria-controls="filter-drawer"
              className="text-button text-ink focus-visible:outline-gold flex items-center gap-2 uppercase focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              <Icon name="filter" className="h-5 w-5" />
              Filter &amp; Sort
              {filters.activeCount > 0 ? <span>({filters.activeCount})</span> : null}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-grid px-gutter lg:px-gutter-lg mx-auto">
        {filters.activeCount > 0 ? (
          <div className="pt-6">
            <ActiveFilters
              selected={filters.selected}
              priceBand={filters.priceBand}
              onToggle={filters.toggleValue}
              onPriceChange={filters.setPriceBand}
              onClearAll={filters.clearAll}
            />
          </div>
        ) : null}

        {results.length === 0 ? (
          <div className="mt-16">
            <EmptyState onClearAll={filters.clearAll} />
          </div>
        ) : (
          <>
            {/*
              Each ProductCard titles itself with an h3. Without a heading for
              the grid as a whole the document jumps h1 -> h3, which is a real
              gap for anyone navigating by headings. The grid is visually
              self-evident, so the label is screen-reader only.
            */}
            <h2 className="sr-only">Products</h2>
            <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-14 md:gap-x-6 lg:grid-cols-3">
              {results.map((product, index) => (
                <Reveal as="li" key={product.id} index={index}>
                  <ProductCard product={product} index={index} />
                </Reveal>
              ))}
            </ul>
          </>
        )}
      </div>

      <FilterDrawer open={drawerOpen} onClose={closeDrawer} filters={filters} />
    </div>
  )
}
