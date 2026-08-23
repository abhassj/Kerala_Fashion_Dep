import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

import RootLayout from '@/components/layout/RootLayout'
import { PATHS } from '@/routes/paths'

import Home from '@/pages/Home'
import Collections from '@/pages/Collections'
import FindYourFit from '@/pages/FindYourFit'
import AboutUs from '@/pages/AboutUs'
import ProductDetail from '@/pages/ProductDetail'
import Cart from '@/pages/Cart'
import Checkout from '@/pages/Checkout'
import OrderConfirmation from '@/pages/OrderConfirmation'
import Login from '@/pages/Login'
import Register from '@/pages/Register'
import PrivacyPolicy from '@/pages/PrivacyPolicy'
import TermsOfService from '@/pages/TermsOfService'
import NotFound from '@/pages/NotFound'

import ProfileLayout from '@/pages/profile/ProfileLayout'
import ProfileOrders from '@/pages/profile/ProfileOrders'
import ProfileAddresses from '@/pages/profile/ProfileAddresses'
import ProfileWishlist from '@/pages/profile/ProfileWishlist'

/**
 * Route table — mirrors the PRD §5 site structure.
 *
 * Every non-Home route currently renders a plain placeholder. In Phase 1 the
 * non-Home routes swap to the branded "Coming Soon" page; from Phase 2 they are
 * replaced one at a time as each page is built.
 *
 * Exported separately from the router so it can be mounted in a MemoryRouter
 * (tests, route smoke checks) without a browser history.
 */
export function AppRoutes() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route path={PATHS.home} element={<Home />} />

        <Route path={PATHS.collections} element={<Collections />} />
        <Route path={PATHS.collectionsCategory} element={<Collections />} />

        <Route path={PATHS.findYourFit} element={<FindYourFit />} />
        <Route path={PATHS.about} element={<AboutUs />} />

        <Route path={PATHS.product} element={<ProductDetail />} />

        <Route path={PATHS.cart} element={<Cart />} />
        <Route path={PATHS.checkout} element={<Checkout />} />
        <Route path={PATHS.orderConfirmation} element={<OrderConfirmation />} />

        <Route path={PATHS.profile} element={<ProfileLayout />}>
          <Route index element={<Navigate to={PATHS.profileOrders} replace />} />
          <Route path={PATHS.profileOrders} element={<ProfileOrders />} />
          <Route path={PATHS.profileAddresses} element={<ProfileAddresses />} />
          <Route path={PATHS.profileWishlist} element={<ProfileWishlist />} />
        </Route>

        <Route path={PATHS.login} element={<Login />} />
        <Route path={PATHS.register} element={<Register />} />

        <Route path={PATHS.privacyPolicy} element={<PrivacyPolicy />} />
        <Route path={PATHS.termsOfService} element={<TermsOfService />} />

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
