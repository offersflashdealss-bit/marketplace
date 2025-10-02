'use client'

import { useState, useEffect } from 'react'
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline'

interface Testimonial {
  id: string
  name: string
  avatar: string
  rating: number
  comment: string
  location: string
  verified: boolean
  productPurchased: string
  date: string
}

interface SocialProofSectionProps {
  testimonials: Testimonial[]
  title: string
  subtitle: string
}

export default function SocialProofSection({ testimonials, title, subtitle }: SocialProofSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying || testimonials.length <= 1) return

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 4000)

    return () => clearInterval(timer)
  }, [currentIndex, isAutoPlaying, testimonials.length])

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span
        key={i}
        className={`text-lg ${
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

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  if (!testimonials || testimonials.length === 0) {
    return null
  }

  return (
    <section className="py-16 lg:py-24 bg-base-200">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-base-content mb-4">
            {title}
          </h2>
          <p className="text-xl text-base-content/70 max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>

        {/* Trust Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">4.9</div>
            <div className="text-base-content/70">Average Rating</div>
            <div className="flex justify-center mt-1">
              {renderStars(4.9)}
            </div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">50K+</div>
            <div className="text-base-content/70">Happy Customers</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">99.8%</div>
            <div className="text-base-content/70">Satisfaction Rate</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">24/7</div>
            <div className="text-base-content/70">Customer Support</div>
          </div>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative max-w-4xl mx-auto">
          {/* Navigation Arrows */}
          {testimonials.length > 1 && (
            <>
              <button
                onClick={goToPrevious}
                onMouseEnter={() => setIsAutoPlaying(false)}
                onMouseLeave={() => setIsAutoPlaying(true)}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 btn btn-circle btn-outline bg-base-100/80 hover:bg-base-100"
                aria-label="Previous testimonial"
              >
                <ChevronLeftIcon className="w-5 h-5" />
              </button>
              <button
                onClick={goToNext}
                onMouseEnter={() => setIsAutoPlaying(false)}
                onMouseLeave={() => setIsAutoPlaying(true)}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 btn btn-circle btn-outline bg-base-100/80 hover:bg-base-100"
                aria-label="Next testimonial"
              >
                <ChevronRightIcon className="w-5 h-5" />
              </button>
            </>
          )}

          {/* Testimonial Cards */}
          <div className="overflow-hidden rounded-2xl">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div
                  key={testimonial.id}
                  className="w-full flex-shrink-0"
                >
                  <div className="card bg-base-100 shadow-xl mx-4">
                    <div className="card-body p-8 lg:p-12">
                      {/* Rating */}
                      <div className="flex items-center justify-center mb-6">
                        {renderStars(testimonial.rating)}
                      </div>

                      {/* Comment */}
                      <blockquote className="text-center text-lg lg:text-xl text-base-content leading-relaxed mb-8">
                        "{testimonial.comment}"
                      </blockquote>

                      {/* Customer Info */}
                      <div className="flex items-center justify-center gap-4">
                        <div className="avatar">
                          <div className="w-16 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                            <img 
                              src={testimonial.avatar} 
                              alt={testimonial.name}
                              loading="lazy"
                            />
                          </div>
                        </div>
                        
                        <div className="text-center">
                          <div className="flex items-center justify-center gap-2 mb-1">
                            <h4 className="font-bold text-base-content">
                              {testimonial.name}
                            </h4>
                            {testimonial.verified && (
                              <div className="badge badge-success badge-sm">
                                <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                                Verified
                              </div>
                            )}
                          </div>
                          <div className="text-sm text-base-content/70">
                            {testimonial.location}
                          </div>
                          <div className="text-sm text-base-content/50">
                            Purchased: {testimonial.productPurchased}
                          </div>
                          <div className="text-xs text-base-content/40 mt-1">
                            {formatDate(testimonial.date)}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Slide Indicators */}
          {testimonials.length > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex 
                      ? 'bg-primary scale-125' 
                      : 'bg-base-content/30 hover:bg-base-content/50'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Additional Trust Elements */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <h4 className="font-semibold text-base-content mb-1">Authentic Products</h4>
            <p className="text-sm text-base-content/70">100% genuine guarantee</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
              </svg>
            </div>
            <h4 className="font-semibold text-base-content mb-1">Secure Payment</h4>
            <p className="text-sm text-base-content/70">SSL encrypted checkout</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-purple-100 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 2L3 7v11h14V7l-7-5zM8 15v-3h4v3H8z"/>
              </svg>
            </div>
            <h4 className="font-semibold text-base-content mb-1">Fast Shipping</h4>
            <p className="text-sm text-base-content/70">Free worldwide delivery</p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-orange-100 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-orange-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <h4 className="font-semibold text-base-content mb-1">Expert Support</h4>
            <p className="text-sm text-base-content/70">24/7 customer service</p>
          </div>
        </div>
      </div>
    </section>
  )
}