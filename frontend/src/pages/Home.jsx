import Hero from '@/components/home/Hero'
import BrandStatement from '@/components/home/BrandStatement'
import CategoryTiles from '@/components/home/CategoryTiles'
import FeaturedBanner from '@/components/home/FeaturedBanner'
import NewArrivals from '@/components/home/NewArrivals'
import LookbookStrip from '@/components/home/LookbookStrip'
import FindYourFitTeaser from '@/components/home/FindYourFitTeaser'
import CraftStory from '@/components/home/CraftStory'

/**
 * Home — section order fixed by PRD §7.1. The footer is section 9 and lives in
 * RootLayout, since every page carries it.
 *
 * The hero is deliberately NOT pinned (§9). Pinning it holds the full-bleed
 * image on screen for roughly a viewport's worth of scrolling, while the navbar
 * has already switched to its solid cream state at the 80px threshold — leaving
 * an opaque bar sitting on top of fully visible hero imagery for most of that
 * distance. That is exactly the state the two-state navbar exists to avoid, and
 * the only way to reconcile them is to move the navbar threshold to ~90vh,
 * which contradicts §6 and PRD §7.1. The navbar wins; the pin goes.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <BrandStatement />
      <CategoryTiles />
      <div className="py-section lg:py-section-lg">
        <FeaturedBanner />
      </div>
      <NewArrivals />
      <LookbookStrip />
      <FindYourFitTeaser />
      <CraftStory />
    </>
  )
}
