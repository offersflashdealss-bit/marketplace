'use client'

import { useState } from 'react'
import { useQuery } from 'convex/react'
import { api } from '../../../../convex/_generated/api'

interface ProductInfoProps {
  product?: any // Optional product prop - if not provided, uses default ChronoX Pro data
}

export function ProductInfo({ product: productProp }: ProductInfoProps) {
  const [quantity, setQuantity] = useState(1)

  // Get product data from Convex (fallback to ChronoX Pro if no product prop provided)
  const fallbackProduct = useQuery(api.products.getProductByName, {
    name: 'ChronoX Pro — Automatic',
  })

  // Use provided product prop or fallback to database query
  const product = productProp || fallbackProduct

  if (!product) {
    return <div className="lg:col-span-5 space-y-6">Loading...</div>
  }

  const handleQuantityChange = (change: number) => {
    const newQuantity = quantity + change
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity)
    }
  }

  const handleAddToCart = () => {
    console.log('Added to cart:', { product: product.name, quantity })
    // Add to cart logic here
  }

  return (
    <section className="lg:col-span-5 space-y-6">
      <div className="space-y-2">
        <h1 className="md:text-4xl text-3xl font-semibold text-white tracking-tight">
          {product.name}
        </h1>
        <p className="text-white/70 text-sm md:text-base">{product.description}</p>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-baseline gap-3">
          <span className="text-3xl font-semibold tracking-tight text-white">${product.price}</span>
          {product.originalPrice && (
            <span className="text-white/40 line-through">${product.originalPrice}</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <div className="flex">
            {[...Array(Math.floor(product.rating))].map((_, i) => (
              <svg
                key={i}
                xmlns="http://www.w3.org/2000/svg"
                className="w-4.5 h-4.5 text-yellow-400"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path>
              </svg>
            ))}
            {product.rating % 1 !== 0 && (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4.5 h-4.5 text-yellow-400"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M22 9.24l-7.19-.62L12 2 9.19 8.62 2 9.24l5.46 4.73L5.82 21 12 17.3"></path>
              </svg>
            )}
          </div>
          <a href="#reviews" className="text-xs text-white/60 hover:text-white transition">
            ({product.reviewCount} reviews)
          </a>
        </div>
      </div>

      <div className="space-y-4 p-4 rounded-lg border border-white/10 bg-white/[0.03]">
        <div className="flex items-center gap-3">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5 text-emerald-400"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M12 3l7 4v5c0 5-3.5 8-7 9-3.5-1-7-4-7-9V7l7-4z"></path>
            <path d="M9 12l2 2 4-4"></path>
          </svg>
          <p className="text-sm text-white/80">2-year international warranty</p>
        </div>
        <div className="flex items-center gap-3">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5 text-sky-400"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M3 7h11v8H3z"></path>
            <path d="M14 10h4l4 3v2h-8z"></path>
            <circle cx="7.5" cy="17.5" r="1.5"></circle>
            <circle cx="18.5" cy="17.5" r="1.5"></circle>
          </svg>
          <p className="text-sm text-white/80">Free 30-day returns & express shipping</p>
        </div>
        <div className="flex items-center gap-3">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5 text-violet-400"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <rect x="5" y="10" width="14" height="10" rx="2"></rect>
            <path d="M8 10V7a4 4 0 1 1 8 0v3"></path>
            <path d="M12 14v4"></path>
          </svg>
          <p className="text-sm text-white/80">Secure checkout via SSL encryption</p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Enhanced Quantity Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label htmlFor="qty" className="text-sm font-medium text-white">
              Quantity
            </label>
            <span className="text-xs text-white/50">Maximum: 10 per order</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="inline-flex items-center rounded-lg border-2 border-white/20 overflow-hidden bg-gradient-to-b from-white/[0.08] to-white/[0.03] shadow-sm hover:border-white/30 transition-all">
              <button
                type="button"
                onClick={() => handleQuantityChange(-1)}
                disabled={quantity <= 1}
                className="px-3 py-3 text-white/90 hover:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed border-r border-white/15 transition-colors group"
                aria-label="Decrease quantity"
              >
                <svg
                  className="w-3.5 h-3.5 group-hover:scale-110 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                </svg>
              </button>
              <div className="px-5 py-3 bg-white/5">
                <input
                  id="qty"
                  type="number"
                  min="1"
                  max="10"
                  value={quantity}
                  onChange={e =>
                    setQuantity(Math.min(10, Math.max(1, parseInt(e.target.value) || 1)))
                  }
                  className="w-10 text-center bg-transparent text-white text-base font-semibold focus:outline-none [-moz-appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                />
              </div>
              <button
                type="button"
                onClick={() => handleQuantityChange(1)}
                disabled={quantity >= 10}
                className="px-3 py-3 text-white/90 hover:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed border-l border-white/15 transition-colors group"
                aria-label="Increase quantity"
              >
                <svg
                  className="w-3.5 h-3.5 group-hover:scale-110 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4v16m8-8H4"
                  />
                </svg>
              </button>
            </div>

            <div className="flex-1 text-sm text-white/60">
              <span className="inline-flex items-center gap-1.5">
                <svg
                  className="w-4 h-4 text-emerald-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span>{quantity > 5 ? 'Bulk order' : 'In stock'}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-4">
          <div className="w-full">
            <button
              onClick={handleAddToCart}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-white text-black font-medium shadow-sm border border-black/10 hover:bg-white/90 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-black/10 active:scale-[0.99] transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              Add to Cart
            </button>
          </div>

          <div className="w-full">
            <button className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md border border-white/15 bg-white/[0.02] hover:bg-white/[0.06] transition font-medium">
              Buy now
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-white/60">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-4 h-4 text-emerald-400"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M20 7 10 17l-5-5"></path>
          </svg>
          <span>Or 4 interest‑free payments of $162.25 with ShopPay • Apple Pay • PayPal</span>
        </div>

        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="rounded-lg border border-white/10 bg-white/[0.03] py-3">
            <div className="text-sm text-white">10 ATM</div>
            <div className="text-[11px] text-white/60">Water resistant</div>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.03] py-3">
            <div className="text-sm text-white">Sapphire</div>
            <div className="text-[11px] text-white/60">Crystal</div>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.03] py-3">
            <div className="text-sm text-white">Swiss Auto</div>
            <div className="text-[11px] text-white/60">Movement</div>
          </div>
        </div>
      </div>
    </section>
  )
}
