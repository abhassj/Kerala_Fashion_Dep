import { useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'

import { products } from '@/data/products'
import { CATEGORIES_WITH_SUBCATEGORIES, PRICE_BANDS } from '@/data/taxonomy'

/** Filters that hold several values at once, stored comma-separated in the URL. */
const MULTI_KEYS = ['brand', 'fabric', 'color', 'size']

/**
 * Collections filter state.
 *
 * The URL is the single source of truth — not component state mirrored into the
 * URL. That gives shareable filtered links, working back/forward buttons, and
 * survival across a refresh for free, with no localStorage and no sync bugs.
 *
 * Shape: /collections?category=premium-wears&subcategory=kurtis
 *                    &brand=studio-kasavu,thari-and-co&size=M&sort=price-asc
 */
export function useCollectionFilters() {
  const [searchParams, setSearchParams] = useSearchParams()

  const category = searchParams.get('category') ?? ''
  const subcategory = searchParams.get('subcategory') ?? ''
  const priceBand = searchParams.get('price') ?? ''
  const sort = searchParams.get('sort') ?? 'new'

  // Deliberately not memoised. Reading and filtering a 12-item catalogue costs
  // nothing, and hand-rolled memoisation here reads `searchParams` — a mutable
  // object — which the React Compiler can't prove safe, so it bails out of
  // optimising the whole hook. Letting the compiler do it is both faster and
  // less code.
  const selected = Object.fromEntries(
    MULTI_KEYS.map((key) => [key, searchParams.get(key)?.split(',').filter(Boolean) ?? []]),
  )

  const supportsSubcategories = CATEGORIES_WITH_SUBCATEGORIES.includes(category)

  /** Write params immutably, dropping any key whose value is empty. */
  const commit = useCallback(
    (changes) => {
      const next = new URLSearchParams(searchParams)
      for (const [key, value] of Object.entries(changes)) {
        const empty = value == null || value === '' || (Array.isArray(value) && value.length === 0)
        if (empty) next.delete(key)
        else next.set(key, Array.isArray(value) ? value.join(',') : value)
      }
      setSearchParams(next, { replace: true })
    },
    [searchParams, setSearchParams],
  )

  const setCategory = useCallback(
    (value) => {
      // Subcategories only exist under Premium and Daily wears, so a category
      // change has to drop a subcategory that no longer applies — otherwise the
      // URL keeps filtering by something with no visible control.
      const keepSubcategory = CATEGORIES_WITH_SUBCATEGORIES.includes(value)
      commit({ category: value, subcategory: keepSubcategory ? subcategory : '' })
    },
    [commit, subcategory],
  )

  const toggleValue = useCallback(
    (key, value) => {
      const current = selected[key] ?? []
      const next = current.includes(value)
        ? current.filter((entry) => entry !== value)
        : [...current, value]
      commit({ [key]: next })
    },
    [commit, selected],
  )

  const clearAll = useCallback(
    () => setSearchParams(new URLSearchParams(), { replace: true }),
    [setSearchParams],
  )

  const results = (() => {
    const band = PRICE_BANDS.find((entry) => entry.slug === priceBand)

    const matched = products.filter((product) => {
      if (category && product.category !== category) return false
      if (supportsSubcategories && subcategory && product.subcategory !== subcategory) return false
      if (selected.brand.length && !selected.brand.includes(product.brandSlug)) return false
      if (selected.fabric.length && !selected.fabric.includes(product.fabric)) return false
      if (selected.color.length && !selected.color.includes(product.color)) return false
      // A size filter matches if the product is available in ANY selected size.
      if (selected.size.length && !selected.size.some((size) => product.sizes.includes(size))) {
        return false
      }
      if (band && (product.price < band.min || (band.max !== null && product.price >= band.max))) {
        return false
      }
      return true
    })

    const sorters = {
      new: (a, b) => b.addedAt.localeCompare(a.addedAt),
      'price-asc': (a, b) => a.price - b.price,
      'price-desc': (a, b) => b.price - a.price,
      popularity: (a, b) => b.popularity - a.popularity,
    }

    return [...matched].sort(sorters[sort] ?? sorters.new)
  })()

  const activeCount =
    MULTI_KEYS.reduce((total, key) => total + selected[key].length, 0) + (priceBand ? 1 : 0)

  return {
    category,
    subcategory,
    priceBand,
    sort,
    selected,
    supportsSubcategories,
    results,
    activeCount,
    setCategory,
    setSubcategory: (value) => commit({ subcategory: value }),
    setPriceBand: (value) => commit({ price: value === priceBand ? '' : value }),
    setSort: (value) => commit({ sort: value }),
    toggleValue,
    clearAll,
  }
}
