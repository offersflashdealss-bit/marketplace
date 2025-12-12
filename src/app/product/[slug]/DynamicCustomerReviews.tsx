'use client'

import { useQuery } from 'convex/react'
import { api } from '../../../../convex/_generated/api'
import { Id } from '../../../../convex/_generated/dataModel'

interface Product {
  _id: string
  name: string
}

interface DynamicCustomerReviewsProps {
  product: Product
}

export function DynamicCustomerReviews({ product }: DynamicCustomerReviewsProps) {
  const reviewsData = useQuery(api.reviews.getReviews, {
    productId: product._id as Id<'products'>,
    limit: 6,
  })

  const reviewStats = useQuery(api.reviews.getReviewStats, {
    productId: product._id as Id<'products'>,
  })

  if (!reviewsData || !reviewStats) {
    return (
      <section className="w-full bg-[#0b0d12] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center">
            <div className="animate-pulse">
              <div className="h-8 bg-white/10 rounded w-48 mx-auto mb-4"></div>
              <div className="h-4 bg-white/5 rounded w-96 mx-auto"></div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  const { reviews } = reviewsData
  const { averageRating, totalReviews, ratingDistribution } = reviewStats

  return (
    <section id="reviews" className="w-full bg-[#0b0d12] py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-semibold text-white mb-4">Customer Reviews</h2>
          <p className="text-white/60">See what our customers say about {product.name}</p>
        </div>

        {/* Rating Summary */}
        <div className="mb-12 max-w-2xl mx-auto">
          <div className="text-center mb-6">
            <div className="text-4xl font-bold text-white mb-2">{averageRating}</div>
            <div className="flex justify-center items-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-5 h-5 ${i < Math.floor(averageRating) ? 'text-yellow-400' : 'text-white/20'}`}
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              ))}
            </div>
            <p className="text-white/60 text-sm">Based on {totalReviews} reviews</p>
          </div>

          {/* Rating Distribution */}
          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map(rating => {
              const count = ratingDistribution[rating] || 0
              const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0
              return (
                <div key={rating} className="flex items-center gap-3">
                  <span className="text-sm text-white/70 w-8">{rating}★</span>
                  <div className="flex-1 bg-white/10 rounded-full h-2">
                    <div
                      className="bg-yellow-400 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="text-sm text-white/60 w-12 text-right">{count}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Reviews Grid */}
        {reviews.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review, index) => (
              <div
                key={index}
                className="p-6 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.05] transition-colors"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-sm font-medium">
                      {review.avatar}
                    </div>
                    <div>
                      <h4 className="font-medium text-white">{review.name}</h4>
                      <p className="text-xs text-white/60">{review.timeAgo}</p>
                    </div>
                  </div>
                  {review.verified && (
                    <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded text-xs font-medium border border-green-500/30">
                      Verified
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-4 h-4 ${i < review.rating ? 'text-yellow-400' : 'text-white/20'}`}
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                    </svg>
                  ))}
                </div>

                <p className="text-white/80 text-sm leading-relaxed mb-4">{review.text}</p>

                {review.images && review.images.length > 0 && (
                  <div className="flex gap-2 mb-4">
                    {review.images.slice(0, 3).map((image, idx) => (
                      <img
                        key={idx}
                        src={image}
                        alt="Review photo"
                        className="w-16 h-16 rounded-lg object-cover border border-white/10"
                      />
                    ))}
                  </div>
                )}

                <div className="flex items-center justify-between text-xs text-white/60">
                  <span>{review.purchase}</span>
                  <div className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V18m-7-8a2 2 0 01-2-2V6a2 2 0 012-2h2.343M7 20L4.414 17.414A2 2 0 014 16.172V6.828a2 2 0 01.586-1.414L6 4h1.343"
                      />
                    </svg>
                    <span>{review.helpfulCount}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* No Reviews State */}
        {reviews.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white/5 flex items-center justify-center">
              <svg
                className="w-8 h-8 text-white/40"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
            </div>
            <h3 className="text-white font-medium mb-2">No reviews yet</h3>
            <p className="text-white/60 text-sm">Be the first to review this product!</p>
          </div>
        )}
      </div>
    </section>
  )
}
