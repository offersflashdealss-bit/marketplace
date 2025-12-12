'use client'

import { notFound } from 'next/navigation'
import { useQuery } from 'convex/react'
import { api } from '../../../../convex/_generated/api'
import { ProductPage } from '../../home/components/ProductPage'

interface DynamicProductPageProps {
  slug: string
}

export function DynamicProductPage({ slug }: DynamicProductPageProps) {
  const product = useQuery(api.products.getProductBySlug, { slug })

  if (product === null) {
    notFound()
  }

  if (!product) {
    return (
      <div className="bg-[#0b0d12] text-white/90 antialiased font-sans min-h-screen">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-10 md:py-16">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-white mx-auto"></div>
            <p className="mt-4 text-white/60">Loading product...</p>
          </div>
        </div>
      </div>
    )
  }

  // Use the exact ProductPage component with product data
  return <ProductPage product={product} />
}
