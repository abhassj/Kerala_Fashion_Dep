import Hero from '@/components/home/Hero'
import BrandStatement from '@/components/home/BrandStatement'
import CategoryTiles from '@/components/home/CategoryTiles'
import FeaturedBanner from '@/components/home/FeaturedBanner'
import NewArrivals from '@/components/home/NewArrivals'
import LookbookStrip from '@/components/home/LookbookStrip'
import FindYourFitTeaser from '@/components/home/FindYourFitTeaser'
import CraftStory from '@/components/home/CraftStory'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

/**
 * Home — section order fixed by PRD §7.1. The footer is section 9 and lives in
 * RootLayout, since every page carries it.
 *
 * Motion (§9.2): the hero pins and the page scrolls up over it. Two things make
 * that work rather than fight the rest of the design:
 *
 *   1. Everything after the hero sits in one opaque `bg-bg` layer above it, so
 *      the content itself is what covers the video. No z-index juggling between
 *      individual sections, and nothing to keep in sync as sections change.
 *   2. The navbar switches state off the sentinel below, not off a pixel count,
 *      so it stays transparent for exactly as long as the hero is behind it.
 *      A fixed threshold would drop a solid cream bar onto a still-visible
 *      hero — see useHeroPassed.
 *
 * `lg` and up only. On a phone the viewport is short, browser chrome resizes it
 * mid-scroll, and a pinned full-height hero mostly reads as a page that won't
 * scroll.
 */
export default function Home() {
  useDocumentTitle(null)

  return (
    <>
      <div className="lg:sticky lg:top-0 lg:h-svh lg:overflow-hidden">
        <Hero />
      </div>

      <div className="bg-bg relative z-10">
        {/*
          Marks where page content begins. The navbar watches this to decide
          when the hero is covered; it is never visible and carries no meaning
          for assistive tech.
        */}
        <span id="hero-sentinel" aria-hidden="true" className="block h-px" />

        <BrandStatement />
        <CategoryTiles />
        <div className="py-section lg:py-section-lg">
          <FeaturedBanner />
        </div>
        <NewArrivals />
        <LookbookStrip />
        <FindYourFitTeaser />
        <CraftStory />
      </div>
    </>
  )
}
