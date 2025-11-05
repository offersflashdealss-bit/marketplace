'use client'

import { useState } from 'react'

export function CustomerReviews() {
  const [selectedFilter, setSelectedFilter] = useState('All')
  const [helpfulCounts, setHelpfulCounts] = useState({ review1: 23, review2: 11 })

  const filters = ['All', 'With photos', '5★', '4★']

  const reviews = [
    {
      id: 'review1',
      name: 'Jordan S.',
      avatar:
        'https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=160&q=80&auto=format&fit=crop',
      rating: 5,
      timeAgo: '3 weeks ago',
      verified: true,
      text: 'Absolutely love the build quality. The dial catches light beautifully and the accuracy is within +5s/day after a week of wear. The bracelet has zero rattle and the clasp feels secure.',
      purchase: 'Black Steel • Steel Bracelet • Wrist 7.0"',
      images: [
        'https://images.unsplash.com/photo-1621619856624-42fd193a0661?w=1080&q=80',
        'https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1526045612212-70caf35c14df?q=80&w=800&auto=format&fit=crop',
      ],
    },
    {
      id: 'review2',
      name: 'Amelia L.',
      avatar:
        'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=160&q=80&auto=format&fit=crop',
      rating: 4,
      timeAgo: '1 month ago',
      verified: true,
      text: 'Fantastic strap options. Swapping to leather gives it a dressy look, while the bracelet feels solid and comfortable. Lost one point because I wish the clasp had micro‑adjusts.',
      purchase: 'Midnight Blue • Leather',
      images: [],
    },
  ]

  const handleHelpful = (reviewId: string) => {
    setHelpfulCounts(prev => ({
      ...prev,
      [reviewId]: prev[reviewId as keyof typeof prev] + 1,
    }))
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
              <div className="flex">{renderStars(5)}</div>
              <span className="text-sm text-white/70">4.8 out of 5 • 128 reviews</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {filters.map(filter => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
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
          {reviews.map(review => (
            <article
              key={review.id}
              className="rounded-xl border border-white/10 bg-white/[0.03] p-5"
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
                  {review.images.map((image, index) => (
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
                  onClick={() => handleHelpful(review.id)}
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
                  Helpful • {helpfulCounts[review.id as keyof typeof helpfulCounts]}
                </button>
                <button type="button" className="text-white/60 hover:text-white/80">
                  Report
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <button className="hover:bg-white/[0.06] text-sm border-white/10 border rounded-md pt-2 pr-4 pb-2 pl-4">
            Load more reviews
          </button>
        </div>
      </div>
    </section>
  )
}
