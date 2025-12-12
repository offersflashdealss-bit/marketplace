'use client'

import { useState } from 'react'

interface Product {
  _id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  rating: number
  reviewCount: number
  colors: Array<{
    name: string
    className: string
  }>
  straps: string[]
}

interface DynamicProductInfoProps {
  product: Product
}

export function DynamicProductInfo({ product }: DynamicProductInfoProps) {
  const [quantity, setQuantity] = useState(1)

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
          <span className="text-3xl font-semibold tracking-tight text-white">
            ${product.price.toLocaleString()}
          </span>
          {product.originalPrice && (
            <span className="text-white/40 line-through">
              ${product.originalPrice.toLocaleString()}
            </span>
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
          <span className="text-xs text-white/60">({product.reviewCount} reviews)</span>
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
            <path d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2 2z"></path>
            <path d="M8 15v-4h8v4"></path>
          </svg>
          <p className="text-sm text-white/80">Free express shipping</p>
        </div>
        <div className="flex items-center gap-3">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5 text-orange-400"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M9 12l2 2 4-4"></path>
            <path d="M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.745 3.745 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z"></path>
          </svg>
          <p className="text-sm text-white/80">Secure checkout</p>
        </div>
      </div>

      {/* Enhanced Quantity Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-white">Quantity</span>
          <span className="text-xs text-white/50">Maximum: 10 per order</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="inline-flex items-center rounded-lg border-2 border-white/20 overflow-hidden bg-gradient-to-b from-white/[0.08] to-white/[0.03] shadow-sm hover:border-white/30 transition-all">
            <button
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

      {/* Add to Cart */}
      <button
        onClick={handleAddToCart}
        className="w-full bg-white text-black font-medium py-3 px-6 rounded-md hover:bg-white/90 transition-colors"
      >
        Add to Cart
      </button>
    </section>
  )
}
