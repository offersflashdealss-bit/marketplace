'use client'

import React from 'react'
import { AnnouncementBar } from './homepage/AnnouncementBar'
import { Header } from './homepage/Header'
import { HeroSection } from './homepage/HeroSection'
import { TrustBar } from './homepage/TrustBar'
import { BrandMarquee } from './homepage/BrandMarquee'
import { FeaturedCollections } from './homepage/FeaturedCollections'
import { NewArrivals } from './homepage/NewArrivals'
import { WatchesSpotlight } from './homepage/WatchesSpotlight'
import { AccessoriesSection } from './homepage/AccessoriesSection'
import { PerfumeSection } from './homepage/PerfumeSection'
import { StoriesSection } from './homepage/StoriesSection'
import { BenefitsSection } from './homepage/BenefitsSection'
import { Newsletter } from './homepage/Newsletter'
import { Footer } from './homepage/Footer'

export function HomePage() {
  return (
    <div
      className="bg-[#0b0d12] text-white/90 antialiased font-sans"
      style={{
        fontFamily:
          "'Inter', ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial",
      }}
    >
      <AnnouncementBar />
      <Header />
      <HeroSection />
      <TrustBar />
      <BrandMarquee />
      <FeaturedCollections />
      <NewArrivals />
      <WatchesSpotlight />
      <AccessoriesSection />
      <PerfumeSection />
      <StoriesSection />
      <BenefitsSection />
      <Newsletter />
      <Footer />
    </div>
  )
}
