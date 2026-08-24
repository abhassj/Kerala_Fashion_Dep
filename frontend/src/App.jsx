import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom'

import RootLayout from '@/components/layout/RootLayout'
import { PATHS } from '@/routes/paths'

import Home from '@/pages/Home'
import Collections from '@/pages/Collections'
import AboutUs from '@/pages/AboutUs'
import ComingSoon from '@/pages/ComingSoon'
import NotFound from '@/pages/NotFound'

/**
 * Phase 0 exposed categories as a path segment. Collections now reads its whole
 * filter state from the query string, so the old shape redirects into the new
 * one rather than becoming a dead link.
 */
function LegacyCategoryRedirect() {
  const { category } = useParams()
  return <Navigate to={`${PATHS.collections}?category=${category}`} replace />
}

/**
 * Route table — PRD §5 site structure.
 *
 * This phase builds Home, Collections and About Us. Every other known route
 * renders the shared Coming Soon page (implementation plan, Phase 1 task 2);
 * genuinely unknown URLs get a real 404 instead.
 *
 * Exported separately from the router so the tree can be mounted in a
 * MemoryRouter for route smoke checks.
 */
export function AppRoutes() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route path={PATHS.home} element={<Home />} />
        <Route path={PATHS.collections} element={<Collections />} />
        <Route path={PATHS.collectionsCategory} element={<LegacyCategoryRedirect />} />
        <Route path={PATHS.about} element={<AboutUs />} />

        {/* Built in Phase 2 — see the implementation plan. */}
        <Route path={PATHS.findYourFit} element={<ComingSoon />} />
        <Route path={PATHS.search} element={<ComingSoon title="Search" />} />
        <Route path={PATHS.product} element={<ComingSoon title="Product Detail" />} />
        <Route path={PATHS.cart} element={<ComingSoon />} />
        <Route path={PATHS.checkout} element={<ComingSoon />} />
        <Route path={PATHS.orderConfirmation} element={<ComingSoon title="Order Confirmation" />} />

        <Route path={PATHS.profile} element={<Navigate to={PATHS.profileOrders} replace />} />
        <Route path={PATHS.profileOrders} element={<ComingSoon />} />
        <Route path={PATHS.profileAddresses} element={<ComingSoon />} />
        <Route path={PATHS.profileWishlist} element={<ComingSoon />} />

        <Route path={PATHS.login} element={<ComingSoon />} />
        <Route path={PATHS.register} element={<ComingSoon />} />

        <Route path={PATHS.privacyPolicy} element={<ComingSoon />} />
        <Route path={PATHS.termsOfService} element={<ComingSoon />} />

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
