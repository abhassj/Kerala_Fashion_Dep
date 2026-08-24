import { useLocation } from 'react-router-dom'

import KasavuLine from '@/components/ui/KasavuLine'
import { UnderlineLink } from '@/components/ui/Button'
import { PATHS } from '@/routes/paths'
import logoInk from '@/assets/logo-ink.png'

/**
 * Shared Coming Soon page.
 *
 * Every route outside the demo three (Home, Collections, About Us) lands here,
 * so the live preview never dead-ends on a blank or broken page. Each entry
 * names the page it stands in for, so a reviewer clicking around can tell the
 * difference between "not built yet" and "broken".
 */
const TITLES = {
  [PATHS.findYourFit]: 'Find Your Fit',
  [PATHS.search]: 'Search',
  [PATHS.cart]: 'Your Bag',
  [PATHS.checkout]: 'Checkout',
  [PATHS.login]: 'Sign In',
  [PATHS.register]: 'Create Account',
  [PATHS.privacyPolicy]: 'Privacy Policy',
  [PATHS.termsOfService]: 'Terms of Service',
  [PATHS.profileOrders]: 'Your Orders',
  [PATHS.profileAddresses]: 'Your Addresses',
  [PATHS.profileWishlist]: 'Your Wishlist',
}

export default function ComingSoon({ title }) {
  const { pathname } = useLocation()
  const heading = title ?? TITLES[pathname] ?? 'Coming Soon'

  return (
    <section className="px-gutter lg:px-gutter-lg py-section lg:py-section-xl">
      <div className="max-w-narrow mx-auto flex flex-col items-center text-center">
        <img
          src={logoInk}
          alt="Kerala Fashion"
          width="900"
          height="430"
          className="h-16 w-auto sm:h-20"
        />

        <p className="text-eyebrow text-gold mt-16 uppercase">Coming soon</p>
        <h1 className="text-h1 font-display text-ink mt-4">{heading}</h1>
        <KasavuLine className="mt-6" />

        <p className="text-body-lg text-muted mt-8">
          This page is still being made. In the meantime, the full collection is open.
        </p>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          <UnderlineLink to={PATHS.home}>Back to home</UnderlineLink>
          <UnderlineLink to={PATHS.collections}>Browse collections</UnderlineLink>
        </div>
      </div>
    </section>
  )
}
