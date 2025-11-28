'use client'

import { useState } from 'react'

interface Product {
  _id: string
  name: string
  images: string[]
}

interface DynamicProductGalleryProps {
  product: Product
}

export function DynamicProductGallery({ product }: DynamicProductGalleryProps) {
  const [mainImage, setMainImage] = useState(product.images[0] || '')
  const [isFavorite, setIsFavorite] = useState(false)

  const handleImageClick = (imageUrl: string) => {
    setMainImage(imageUrl)
  }

  return (
    <section className="lg:col-span-7 space-y-4">
      <div className="relative aspect-[4/5] rounded-xl overflow-hidden border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent">
        <img
          src={mainImage}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        <button
          onClick={() => setIsFavorite(!isFavorite)}
          className="absolute top-3 right-3 p-2 rounded-md border border-white/10 bg-black/30 hover:bg-black/50 transition"
          aria-label="Add to wishlist"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className={`w-5 h-5 transition-colors ${isFavorite ? 'text-red-400 fill-current' : 'text-white/60'}`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
      </div>

      {/* Thumbnail Gallery */}
      {product.images.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {product.images.map((image, index) => (
            <button
              key={index}
              onClick={() => handleImageClick(image)}
              className={`
                aspect-square rounded-lg overflow-hidden border-2 transition-all
                ${mainImage === image ? 'border-white' : 'border-white/20 hover:border-white/40'}
              `}
            >
              <img
                src={image}
                alt={`${product.name} - View ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Product Features Badge */}
      <div className="flex flex-wrap gap-2">
        <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-full text-xs font-medium border border-emerald-500/20">
          Premium Quality
        </span>
        <span className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-xs font-medium border border-blue-500/20">
          Authentic
        </span>
        <span className="px-3 py-1 bg-purple-500/10 text-purple-400 rounded-full text-xs font-medium border border-purple-500/20">
          Limited Edition
        </span>
      </div>
    </section>
  )
}