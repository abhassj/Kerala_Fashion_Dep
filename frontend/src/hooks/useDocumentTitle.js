import { useEffect } from 'react'

const BASE = 'Kerala Fashion'

/**
 * Set the document title for the current page. Restores the previous title on
 * unmount so route transitions don't leave stale titles in the tab.
 *
 * @param {string} page — the page-specific segment, e.g. "Collections"
 */
export function useDocumentTitle(page) {
  useEffect(() => {
    const prev = document.title
    document.title = page ? `${page} — ${BASE}` : `${BASE} — Tradition in Style`
    return () => {
      document.title = prev
    }
  }, [page])
}
