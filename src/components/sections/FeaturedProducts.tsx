'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { ChevronLeftIcon, ChevronRightIcon, HeartIcon, ShoppingCartIcon, EyeIcon } from '@heroicons/react/24/outline'
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid'
import LazyImage from '@/components/ui/LazyImage'

interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  discount?: number
  rating: number
  reviewCount: number
  image: string
  category: string
  brand: string
  isNew?: boolean
  isBestSeller?: boolean
  isTrending?: boolean
  inStock: boolean
  stockCount?: number
  description: string
}

interface FeaturedProductsProps {
  products: Product[]
  title: string
  subtitle: string
  showSocialProof?: boolean
  backgroundColor?: string
}

export default function FeaturedProducts({ 
  products, 
  title, 
  subtitle, 
  showSocialProof = true,
  backgroundColor = "bg-base-100"
}: FeaturedProductsProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [wishlist, setWishlist] = useState<Set<string>>(new Set())
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const itemsPerView = 4
  const maxIndex = Math.max(0, products.length - itemsPerView)

  const scrollToIndex = (index: number) => {
    const clampedIndex = Math.max(0, Math.min(index, maxIndex))
    setCurrentIndex(clampedIndex)
    
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current
      const itemWidth = container.scrollWidth / products.length
      container.scrollTo({
        left: clampedIndex * itemWidth,
        behavior: 'smooth'
      })
    }
  }

  const goToPrevious = () => {
    scrollToIndex(currentIndex - 1)
  }

  const goToNext = () => {
    scrollToIndex(currentIndex + 1)
  }

  const toggleWishlist = (productId: string) => {
    setWishlist(prev => {
      const newWishlist = new Set(prev)
      if (newWishlist.has(productId)) {
        newWishlist.delete(productId)
      } else {
        newWishlist.add(productId)
      }
      return newWishlist
    })
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price)
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span
        key={i}
        className={`text-sm ${
          i < Math.floor(rating) 
            ? 'text-warning' 
            : i < rating 
            ? 'text-warning opacity-50' 
            : 'text-base-content/20'
        }`}
      >
        ★
      </span>
    ))
  }

  if (!products || products.length === 0) {
    return (
      <section className={`py-16 ${backgroundColor}`}>
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-base-content">{title}</h2>
          <p className="text-lg text-base-content/70 mt-4">No products available at the moment.</p>
        </div>
      </section>
    )
  }

  return (
    <section className={`py-16 lg:py-24 ${backgroundColor}`}>
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-4xl lg:text-5xl font-bold text-base-content mb-4">
              {title}
            </h2>
            <p className="text-xl text-base-content/70 max-w-2xl">
              {subtitle}
            </p>
          </div>

          {/* Navigation Controls */}
          {products.length > itemsPerView && (
            <div className="flex gap-2">
              <button
                onClick={goToPrevious}
                disabled={currentIndex <= 0}
                className="btn btn-circle btn-outline disabled:opacity-50"
                aria-label="Previous products"
              >
                <ChevronLeftIcon className="w-5 h-5" />
              </button>
              <button
                onClick={goToNext}
                disabled={currentIndex >= maxIndex}
                className="btn btn-circle btn-outline disabled:opacity-50"
                aria-label="Next products"
              >
                <ChevronRightIcon className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        {/* Products Carousel */}
        <div className="relative">
          <div 
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide pb-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {products.map((product) => (
              <div
                key={product.id}
                className="flex-none w-80 group"
              >
                <div className="card bg-base-100 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  {/* Product Image */}
                  <figure className="relative h-64 overflow-hidden">
                    <LazyImage
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                      className="group-hover:scale-105 transition-transform duration-500"
                      placeholder="blur"
                    />
                    
                    {/* Badges */}
                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                      {product.isNew && (
                        <div className="badge badge-success badge-sm font-semibold">New</div>
                      )}
                      {product.isBestSeller && (
                        <div className="badge badge-warning badge-sm font-semibold">Best Seller</div>
                      )}
                      {product.isTrending && (
                        <div className="badge badge-info badge-sm font-semibold">Trending</div>
                      )}
                      {product.discount && (
                        <div className="badge badge-error badge-sm font-semibold">
                          -{product.discount}%
                        </div>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button
                        onClick={() => toggleWishlist(product.id)}
                        className="btn btn-circle btn-sm bg-white/90 hover:bg-white border-none"
                        aria-label="Add to wishlist"
                      >
                        {wishlist.has(product.id) ? (
                          <HeartSolidIcon className="w-4 h-4 text-red-500" />
                        ) : (
                          <HeartIcon className="w-4 h-4 text-base-content" />
                        )}
                      </button>
                      <Link
                        href={`/${product.category}/${product.id}`}
                        className="btn btn-circle btn-sm bg-white/90 hover:bg-white border-none"
                        aria-label="Quick view"
                      >
                        <EyeIcon className="w-4 h-4 text-base-content" />
                      </Link>
                    </div>

                    {/* Stock Indicator */}
                    {!product.inStock && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <div className="badge badge-error badge-lg">Out of Stock</div>
                      </div>
                    )}
                  </figure>

                  {/* Card Body */}
                  <div className="card-body p-6">
                    {/* Brand */}
                    <div className="text-sm text-base-content/60 font-medium mb-1">
                      {product.brand}
                    </div>

                    {/* Product Name */}
                    <h3 className="card-title text-lg font-bold text-base-content mb-2 line-clamp-2">
                      <Link 
                        href={`/${product.category}/${product.id}`}
                        className="hover:text-primary transition-colors"
                      >
                        {product.name}
                      </Link>
                    </h3>

                    {/* Rating and Reviews */}
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center">
                        {renderStars(product.rating)}
                      </div>
                      <span className="text-sm text-base-content/70">
                        ({product.reviewCount})
                      </span>
                    </div>

                    {/* Price */}
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-2xl font-bold text-primary">
                        {formatPrice(product.price)}
                      </span>
                      {product.originalPrice && (
                        <span className="text-lg text-base-content/50 line-through">
                          {formatPrice(product.originalPrice)}
                        </span>
                      )}
                    </div>

                    {/* Social Proof */}
                    {showSocialProof && product.stockCount && product.stockCount <= 5 && (
                      <div className="text-sm text-orange-600 mb-3">
                        Only {product.stockCount} left in stock!
                      </div>
                    )}

                    {/* Actions */}
                    <div className="card-actions justify-between items-center">
                      <button
                        disabled={!product.inStock}
                        className="btn btn-primary btn-sm flex-1 disabled:opacity-50"
                      >
                        <ShoppingCartIcon className="w-4 h-4 mr-2" />
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12">
          <Link 
            href="/products"
            className="btn btn-outline btn-lg px-8"
          >
            View All Products
          </Link>
        </div>
      </div>
    </section>
  )
}