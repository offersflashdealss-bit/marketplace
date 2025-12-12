'use client'

import { useQuery } from 'convex/react'
import { api } from '../../../../convex/_generated/api'

interface ProductSpecsProps {
  product?: any // Optional product prop - if not provided, uses default ChronoX Pro data
}

export function ProductSpecs({ product: productProp }: ProductSpecsProps) {
  // Get product data from Convex (fallback to ChronoX Pro if no product prop provided)
  const fallbackProduct = useQuery(api.products.getProductByName, {
    name: 'ChronoX Pro — Automatic',
  })

  // Use provided product prop or fallback to database query
  const product = productProp || fallbackProduct

  if (!product) {
    return <div>Loading...</div>
  }

  const specs = [
    { label: 'Movement', value: product.specs.movement },
    { label: 'Power Reserve', value: product.specs.powerReserve },
    { label: 'Case', value: product.specs.case },
    { label: 'Crystal', value: product.specs.crystal },
    { label: 'Water Resistance', value: product.specs.waterResistance },
    { label: 'Lume', value: product.specs.lume },
    { label: 'Thickness', value: product.specs.thickness },
    { label: 'Lug Width', value: product.specs.lugWidth },
  ]

  return (
    <section id="specs" className="border-t border-white/10 bg-white/[0.02]">
      <div className="md:px-6 md:py-16 max-w-7xl mr-auto ml-auto pt-12 pr-4 pb-12 pl-4">
        <div className="flex items-end justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white">
            Specifications
          </h2>
          <span className="text-xs text-white/60">Model: {product.specs.model}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-6">
          <div className="md:col-span-7 rounded-xl border border-white/10 bg-white/[0.03] p-6">
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
              {specs.map((spec, index) => (
                <div key={index}>
                  <dt className="text-xs uppercase tracking-wide text-white/50">{spec.label}</dt>
                  <dd className="text-white mt-1">{spec.value}</dd>
                </div>
              ))}
              <div className="sm:col-span-2">
                <dt className="text-xs uppercase tracking-wide text-white/50">Included</dt>
                <dd className="text-white mt-1">{product.specs.included}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
