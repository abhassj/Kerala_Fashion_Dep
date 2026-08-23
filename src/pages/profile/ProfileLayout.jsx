import { NavLink, Outlet } from 'react-router-dom'
import { PATHS } from '@/routes/paths'

const PROFILE_TABS = [
  { label: 'Orders', to: PATHS.profileOrders },
  { label: 'Addresses', to: PATHS.profileAddresses },
  { label: 'Wishlist', to: PATHS.profileWishlist },
]

/** PRD §7.7 — Profile shell holding the Orders / Addresses / Wishlist sub-routes. */
export default function ProfileLayout() {
  return (
    <section className="max-w-narrow px-gutter py-section lg:px-gutter-lg lg:py-section-lg mx-auto">
      <p className="text-eyebrow text-muted uppercase">Your account</p>
      <h1 className="text-h1 font-display text-ink mt-3">Profile</h1>
      <div aria-hidden="true" className="bg-gold mt-6 h-px w-16" />

      <nav aria-label="Profile sections" className="border-sand mt-10 flex gap-6 border-b pb-4">
        {PROFILE_TABS.map(({ label, to }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              [
                'text-button text-ink decoration-gold uppercase underline-offset-8',
                'transition-colors duration-200 hover:underline',
                isActive ? 'underline' : '',
              ].join(' ')
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-10">
        <Outlet />
      </div>
    </section>
  )
}
