import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import Icon from '@/components/ui/Icon'
import { CATEGORY_LINKS, PRIMARY_LINKS, UTILITY_LINKS } from '@/components/layout/navLinks'
import { PATHS } from '@/routes/paths'

/**
 * Prada-style side menu drawer.
 *
 * Smooth cubic-bezier entry for a premium feel. Features an accordion for
 * sub-categories and staggered entry animations for links.
 * Keyboard focus is trapped while open, and scrolling is locked.
 */
export default function SideMenu({ open, onClose }) {
  const panelRef = useRef(null)
  const closeButtonRef = useRef(null)
  const [collectionsOpen, setCollectionsOpen] = useState(false)
  const navigate = useNavigate()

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

      const focusable = panelRef.current?.querySelectorAll('a[href], button:not([disabled])')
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

  const handleLinkClick = () => {
    onClose()
    // Reset accordion state after closing so it's fresh next time
    setTimeout(() => setCollectionsOpen(false), 300)
  }

  const handleSearch = () => {
    onClose()
    // No search exists yet (it isn't in the PRD site structure). Until the
    // product decision is made it follows the same rule as every other unbuilt
    // route this phase and lands on Coming Soon, rather than dead-ending.
    navigate(PATHS.search)
  }

  return (
    <>
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 z-50 bg-black/40 transition-opacity duration-[400ms] ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      {/* Drawer */}
      <div
        ref={panelRef}
        id="side-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        // `invisible` when closed is doing real work, not cosmetics: the drawer
        // stays mounted so it can animate, and a translated-but-visible panel
        // keeps its links in the tab order — keyboard users would tab into an
        // off-screen menu. visibility:hidden takes them out, and transitioning
        // it alongside transform means it only applies once the panel has slid
        // away. aria-hidden keeps screen readers in step.
        aria-hidden={!open}
        className={`bg-bg fixed inset-y-0 left-0 z-50 flex w-full flex-col transition-[transform,visibility] duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] sm:w-[420px] ${
          open ? 'visible translate-x-0' : 'invisible -translate-x-full'
        }`}
      >
        {/* Header matching Prada style: Close and Search side-by-side */}
        <div className="px-gutter lg:px-gutter-lg flex h-16 shrink-0 items-center justify-start gap-8 lg:h-20">
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="group text-ink focus-visible:outline-gold flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <Icon name="close" className="h-4 w-4" />
            <span className="text-button uppercase">Close</span>
          </button>

          <button
            type="button"
            onClick={handleSearch}
            className="group text-ink focus-visible:outline-gold flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            <Icon name="search" className="h-4 w-4" />
            <span className="text-button uppercase">Search</span>
          </button>
        </div>

        {/* Scrollable Body */}
        <nav aria-label="Menu" className="px-gutter lg:px-gutter-lg flex-1 overflow-y-auto py-12">
          <ul className="space-y-6">
            {PRIMARY_LINKS.map(({ label, to }, index) => {
              const isCollections = label === 'Collections'

              // Staggered reveal based on index
              const staggerDelay = open ? `${150 + index * 50}ms` : '0ms'
              const revealClass = open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'

              return (
                <li
                  key={to}
                  className={`transition-all duration-500 ease-out ${revealClass}`}
                  style={{ transitionDelay: staggerDelay }}
                >
                  {isCollections ? (
                    <div>
                      <button
                        type="button"
                        onClick={() => setCollectionsOpen((prev) => !prev)}
                        aria-expanded={collectionsOpen}
                        className="text-h3 font-display text-ink focus-visible:outline-gold flex w-full items-center justify-between focus-visible:outline-2 focus-visible:outline-offset-4"
                      >
                        {label}
                        <Icon
                          name="chevronDown"
                          className={`h-5 w-5 transition-transform duration-300 ${collectionsOpen ? 'rotate-180' : ''}`}
                        />
                      </button>

                      {/* CSS-only accordion animation using grid-template-rows */}
                      <div
                        className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          collectionsOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <ul className="mt-4 space-y-4 pb-2 pl-4">
                            <li>
                              <Link
                                to={PATHS.collections}
                                onClick={handleLinkClick}
                                className="text-body-lg text-ink focus-visible:outline-gold block"
                              >
                                View All
                              </Link>
                            </li>
                            {CATEGORY_LINKS.map((sublink) => (
                              <li key={sublink.to}>
                                <Link
                                  to={sublink.to}
                                  onClick={handleLinkClick}
                                  className="text-body-lg text-muted hover:text-ink focus-visible:outline-gold block transition-colors duration-200"
                                >
                                  {sublink.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <Link
                      to={to}
                      onClick={handleLinkClick}
                      className="text-h3 font-display text-ink focus-visible:outline-gold block focus-visible:outline-2 focus-visible:outline-offset-4"
                    >
                      {label}
                    </Link>
                  )}
                </li>
              )
            })}
          </ul>

          {/* Utility Links at the bottom, revealed last */}
          <ul
            className={`border-sand mt-16 space-y-4 border-t pt-8 transition-all duration-500 ease-out ${
              open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
            style={{ transitionDelay: open ? '350ms' : '0ms' }}
          >
            {UTILITY_LINKS.map(({ label, to, icon }) => (
              <li key={to}>
                <Link
                  to={to}
                  onClick={handleLinkClick}
                  className="text-body text-ink focus-visible:outline-gold flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  <Icon name={icon} className="h-5 w-5" />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  )
}
