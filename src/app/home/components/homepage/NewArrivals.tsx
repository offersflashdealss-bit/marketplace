'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useQuery } from 'convex/react'
import { api } from '../../../../../convex/_generated/api'

export function NewArrivals() {
  const products = useQuery(api.products.getAllProducts)

  // Get the 4 most recent products (or filter by category if needed)
  const newArrivals = products?.slice(0, 4)

  if (!products) {
    return (
      <section id="new" className="border-t border-white/10 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white">
                New Arrivals
              </h2>
              <p className="text-sm text-white/60 mt-1">Fresh drops from our first‑copy curation</p>
            </div>
          </div>
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto"></div>
            <p className="mt-4 text-white/60">Loading products...</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="new" className="border-t border-white/10 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white">
              New Arrivals
            </h2>
            <p className="text-sm text-white/60 mt-1">Fresh drops from our first‑copy curation</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="px-3 py-2 rounded-md border border-white/10 bg-white text-black text-sm hover:bg-white/90">
              All
            </button>
            <button className="hover:bg-white/[0.06] text-sm text-white/70 border-white/10 border rounded-md pt-2 pr-3 pb-2 pl-3">
              Watches
            </button>
            <button className="px-3 py-2 rounded-md border border-white/10 bg-white/[0.02] text-sm text-white/70 hover:bg-white/[0.06]">
              Accessories
            </button>
            <button className="px-3 py-2 rounded-md border border-white/10 bg-white/[0.02] text-sm text-white/70 hover:bg-white/[0.06]">
              Perfumes
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals?.map((product) => (
            <Link
              href={`/product/${product.slug}`}
              key={product._id}
              className="group rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent overflow-hidden block"
            >
              <div className="relative aspect-[4/5]">
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition"
                  width={1600}
                  height={2000}
                />
                <button
                  className="absolute top-3 right-3 p-2 rounded-md border border-white/10 bg-black/30 hover:bg-black/50 transition"
                  aria-label="Wishlist"
                  onClick={(e) => {
                    e.preventDefault()
                    // Add to wishlist logic here
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4.5 h-4.5 text-white/90"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M19 14.5 12 21l-7-6.5a5 5 0 1 1 7-7 5 5 0 0 1 7 7Z"></path>
                  </svg>
                </button>
                <div className="absolute bottom-3 left-3 px-2 py-1 rounded bg-black/40 border border-white/10 text-[11px]">
                  New
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-sm text-white/90">{product.name}</h3>
                <div className="mt-1 flex items-center gap-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-3.5 h-3.5 text-yellow-400"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path
                      d="m12 17 5.2 3-1.4-5.9L20 9.2l-6-.5L12 3 10 8.7l-6 .5 4.2 4.9L6.8 20z"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                  <span className="text-xs text-white/60">{product.rating}</span>
                </div>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="text-white font-medium">${product.price}</span>
                  {product.originalPrice && (
                    <span className="text-white/50 line-through">${product.originalPrice}</span>
                  )}
                </div>
                <button 
                  className="mt-3 w-full px-3 py-2 rounded-md border border-white/10 bg-white/[0.04] hover:bg-white/[0.06] text-sm transition"
                  onClick={(e) => {
                    e.preventDefault()
                    // Add to cart logic here
                  }}
                >
                  Add
                </button>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
