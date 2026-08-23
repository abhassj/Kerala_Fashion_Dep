import { Outlet } from 'react-router-dom'
import Navbar from '@/components/layout/Navbar'

/**
 * Shell wrapped around every route.
 *
 * PHASE 1 adds the announcement bar above the navbar and the footer below the
 * outlet (design doc §6). Neither is built here.
 */
export default function RootLayout() {
  return (
    <div className="bg-bg text-ink flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  )
}
