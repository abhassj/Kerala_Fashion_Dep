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
