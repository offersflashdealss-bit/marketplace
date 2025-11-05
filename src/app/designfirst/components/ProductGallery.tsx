'use client'

import { useState } from 'react'

export function ProductGallery() {
  const [mainImage, setMainImage] = useState(
    'https://images.unsplash.com/photo-1621619856624-42fd193a0661?w=1080&q=80'
  )
  const [isFavorite, setIsFavorite] = useState(false)

  const galleryImages = [
    {
      thumb: 'https://images.unsplash.com/photo-1642615835477-d303d7dc9ee9?w=1080&q=80',
      full: 'https://images.unsplash.com/photo-1520591799313-4756b53c1c88?q=80&w=1974&auto=format&fit=crop',
      alt: 'ChronoX Pro - Black Steel view',
    },
    {
      thumb: 'https://images.unsplash.com/photo-1635151227785-429f420c6b9d?w=1080&q=80',
      full: 'https://images.unsplash.com/photo-1524594227084-3d4483f19fb1?q=80&w=1974&auto=format&fit=crop',
      alt: 'ChronoX Pro - Dial detail',
    },
    {
      thumb: 'https://images.unsplash.com/photo-1621619856624-42fd193a0661?w=1080&q=80',
      full: 'https://images.unsplash.com/photo-1518546305927-5a555bb7020a?q=80&w=1974&auto=format&fit=crop',
      alt: 'ChronoX Pro - Wrist shot',
    },
    {
      thumb:
        'https://images.unsplash.com/photo-1526045478516-99145907023c?q=80&w=800&auto=format&fit=crop',
      full: 'https://images.unsplash.com/photo-1526045478516-99145907023c?q=80&w=1974&auto=format&fit=crop',
      alt: 'ChronoX Pro - Sapphire caseback',
    },
  ]

  const handleImageClick = (imageUrl: string) => {
    setMainImage(imageUrl)
  }

  return (
    <section className="lg:col-span-7 space-y-4">
      <div className="relative aspect-[4/5] rounded-xl overflow-hidden border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent">
        <img
          src={mainImage}
          alt="ChronoX Pro Watch - Black Steel"
          className="w-full h-full object-cover"
        />
        <button
          onClick={() => setIsFavorite(!isFavorite)}
          className="absolute top-3 right-3 p-2 rounded-md border border-white/10 bg-black/30 hover:bg-black/50 transition"
          aria-label="Add to wishlist"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5 text-white/90"
            viewBox="0 0 24 24"
            fill={isFavorite ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M19 14.5 12 21l-7-6.5a5 5 0 1 1 7-7 5 5 0 0 1 7 7Z"></path>
          </svg>
        </button>
        <div className="absolute bottom-3 left-3 flex items-center gap-2 px-2.5 py-1.5 rounded-md border border-white/10 bg-black/30 backdrop-blur text-xs">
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
          <span className="text-white/80">In stock — ships today</span>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {galleryImages.map((image, index) => (
          <button
            key={index}
            onClick={() => handleImageClick(image.full)}
            className="group aspect-square rounded-lg overflow-hidden border border-white/10 hover:border-white/20 transition"
          >
            <img
              src={image.thumb}
              alt={image.alt}
              className="w-full h-full object-cover group-hover:scale-[1.02] transition"
            />
          </button>
        ))}
      </div>
    </section>
  )
}
