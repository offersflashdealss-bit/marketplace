'use client'

import { ProductHeader } from './ProductHeader'
import { ProductGallery } from './ProductGallery'
import { ProductInfo } from './ProductInfo'
import { FeatureHighlights } from './FeatureHighlights'
import { ProductSpecs } from './ProductSpecs'
import { CustomerReviews } from './CustomerReviews'
import { BestSellers } from './BestSellers'

interface ProductPageProps {
  product?: any // Optional product prop - if not provided, uses default ChronoX Pro data
}

export function ProductPage({ product }: ProductPageProps) {
  return (
    <div className="bg-[#0b0d12] text-white/90 antialiased font-sans min-h-screen">
      {/* Top Announcement */}
      <div className="w-full bg-white/[0.03] text-xs md:text-sm text-white/80 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-2 flex items-center justify-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M3 3h18v13H3z"></path>
            <path d="M8 21h8"></path>
            <path d="M12 16v5"></path>
          </svg>
          <span className="tracking-tight">Free express shipping on orders over $200</span>
        </div>
      </div>

      <ProductHeader />

      <main className="max-w-7xl mx-auto px-4 md:px-6 py-10 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10">
          <ProductGallery product={product} />
          <ProductInfo product={product} />
        </div>
        <FeatureHighlights product={product} />
      </main>

      <ProductSpecs product={product} />
      <CustomerReviews product={product} />
      <BestSellers />
    </div>
  )
}
