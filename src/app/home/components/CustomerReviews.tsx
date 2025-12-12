'use client'

import { useState } from 'react'
import { useQuery, useMutation } from 'convex/react'
import { api } from '../../../../convex/_generated/api'
import type { Id } from '../../../../convex/_generated/dataModel'

interface CustomerReviewsProps {
  product?: any // Optional product prop - if not provided, uses default ChronoX Pro data
}

export function CustomerReviews({ product: productProp }: CustomerReviewsProps) {
  const [selectedFilter, setSelectedFilter] = useState('All')
  const [loadedReviews, setLoadedReviews] = useState(6) // Start with 6 reviews
  const [isLoading, setIsLoading] = useState(false)

  const filters = ['All', 'With photos', '5★', '4★']

  // Get the first product (ChronoX Pro) if no product prop provided
  const products = useQuery(api.products.getAllProducts)
  const fallbackProduct = products?.[0]

  // Use provided product prop or fallback to database query
  const product = productProp || fallbackProduct
  const productId = product?._id

  // Fetch reviews with pagination and filtering
  const reviewsData = useQuery(
    api.reviews.getReviews,
    productId
      ? {
          productId: productId as Id<'products'>,
          limit: loadedReviews,
          offset: 0,
          filter: selectedFilter,
        }
      : 'skip'
  )

  // Get review statistics
  const reviewStats = useQuery(
    api.reviews.getReviewStats,
    productId
      ? {
          productId: productId as Id<'products'>,
        }
      : 'skip'
  )

  const incrementHelpful = useMutation(api.reviews.incrementHelpfulCount)

  const handleHelpful = async (reviewId: Id<'reviews'>) => {
    try {
      await incrementHelpful({ reviewId })
    } catch (error) {
      console.error('Error updating helpful count:', error)
    }
  }

  const handleLoadMore = async () => {
    if (isLoading || !reviewsData?.hasMore) return

    setIsLoading(true)
    // Add a small delay for smooth UX
    setTimeout(() => {
      setLoadedReviews(prev => prev + 4) // Load 4 more reviews
      setIsLoading(false)
    }, 500)
  }

  const handleFilterChange = (filter: string) => {
    setSelectedFilter(filter)
    setLoadedReviews(6) // Reset to initial load count when filter changes
  }

  // Loading state
  if (!reviewsData || !reviewStats) {
    return (
      <section id="reviews" className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
          <div className="animate-pulse">
            <div className="h-8 bg-white/10 rounded mb-4 w-48"></div>
            <div className="h-4 bg-white/5 rounded mb-8 w-32"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2].map(i => (
                <div key={i} className="h-48 bg-white/5 rounded-xl"></div>
              ))}
            </div>
          </div>
        </div>
      </section>
    )
  }

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <svg
        key={i}
        xmlns="http://www.w3.org/2000/svg"
        className={`w-4 h-4 ${i < rating ? 'text-yellow-400' : 'text-yellow-400/30'}`}
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path>
      </svg>
    ))
  }

  return (
    <section id="reviews" className="border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white">
              Customer Reviews
            </h2>
            <div className="mt-2 flex items-center gap-2">
              <div className="flex">{renderStars(Math.round(reviewStats.averageRating))}</div>
              <span className="text-sm text-white/70">
                {reviewStats.averageRating} out of 5 • {reviewStats.totalReviews} reviews
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {filters.map(filter => (
              <button
                key={filter}
                onClick={() => handleFilterChange(filter)}
                className={`px-3 py-2 rounded-md border text-sm transition ${
                  selectedFilter === filter
                    ? 'border-white/10 bg-white/[0.03]'
                    : 'border-white/10 bg-white/[0.02] hover:bg-white/[0.06]'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviewsData.reviews.map((review: any) => (
            <article
              key={review._id}
              className="rounded-xl border border-white/10 bg-white/[0.03] p-5 opacity-0 animate-[fadeIn_0.5s_ease-in-out_forwards]"
              style={{ animationDelay: `${reviewsData.reviews.indexOf(review) * 0.1}s` }}
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full overflow-hidden border border-white/10">
                  <img
                    className="w-full h-full object-cover"
                    src={review.avatar}
                    alt={`${review.name} avatar`}
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-medium text-white">{review.name}</h3>
                    {review.verified && (
                      <span className="text-[11px] text-emerald-400">Verified Buyer</span>
                    )}
                  </div>
                  <div className="flex items-center">{renderStars(review.rating)}</div>
                </div>
                <div className="ml-auto text-xs text-white/50">{review.timeAgo}</div>
              </div>

              <p className="mt-4 text-white/80 text-sm">{review.text}</p>
              <p className="mt-2 text-white/60 text-xs">Purchased: {review.purchase}</p>

              {review.images.length > 0 && (
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {review.images.map((image: string, index: number) => (
                    <img
                      key={index}
                      className="rounded-lg border border-white/10 object-cover h-24 w-full"
                      src={image}
                      alt={`Review image ${index + 1}`}
                    />
                  ))}
                </div>
              )}

              <div className="mt-4 flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={() => handleHelpful(review._id)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] transition text-white/80"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-3.5 h-3.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M7 10v12"></path>
                    <path d="M15 5.88 14 10h7.11a2 2 0 0 1 2 2.18l-1 9A2 2 0 0 1 20.11 23H9a2 2 0 0 1-2-2v-9"></path>
                    <path d="M7 10 9.66 4.6A2 2 0 0 1 11.45 3H12a2 2 0 0 1 2 2v0"></path>
                  </svg>
                  Helpful • {review.helpfulCount}
                </button>
                <button type="button" className="text-white/60 hover:text-white/80">
                  Report
                </button>
              </div>
            </article>
          ))}
        </div>

        {reviewsData.hasMore && (
          <div className="mt-8 flex justify-center">
            <button
              onClick={handleLoadMore}
              disabled={isLoading}
              className="hover:bg-white/[0.06] text-sm border-white/10 border rounded-md pt-2 pr-4 pb-2 pl-4 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Loading...
                </>
              ) : (
                <>Load more reviews</>
              )}
            </button>
          </div>
        )}

        {/* Show review count */}
        <div className="mt-4 flex justify-center">
          <span className="text-xs text-white/50">
            Showing {Math.min(loadedReviews, reviewsData.total)} of {reviewsData.total} reviews
          </span>
        </div>
      </div>
    </section>
  )
}
