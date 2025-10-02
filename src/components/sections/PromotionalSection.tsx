'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ClockIcon } from '@heroicons/react/24/outline'

interface FlashSale {
  id: string
  title: string
  description: string
  discount: number
  endTime: string
  image: string
}

interface SeasonalOffer {
  id: string
  title: string
  description: string
  image: string
  cta: { text: string; href: string }
}

interface PromotionalSectionProps {
  flashSales: FlashSale[]
  seasonalOffers: SeasonalOffer[]
}

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

export default function PromotionalSection({ flashSales, seasonalOffers }: PromotionalSectionProps) {
  const [timeLeft, setTimeLeft] = useState<{ [key: string]: TimeLeft }>({})

  // Countdown timer functionality
  useEffect(() => {
    const calculateTimeLeft = (endTime: string): TimeLeft => {
      const difference = new Date(endTime).getTime() - new Date().getTime()
      
      if (difference > 0) {
        return {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        }
      }
      
      return { days: 0, hours: 0, minutes: 0, seconds: 0 }
    }

    const timer = setInterval(() => {
      const newTimeLeft: { [key: string]: TimeLeft } = {}
      flashSales.forEach(sale => {
        newTimeLeft[sale.id] = calculateTimeLeft(sale.endTime)
      })
      setTimeLeft(newTimeLeft)
    }, 1000)

    return () => clearInterval(timer)
  }, [flashSales])

  const formatTime = (value: number): string => {
    return value.toString().padStart(2, '0')
  }

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-primary/5 to-secondary/5">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-base-content mb-4">
            Special Offers & Deals
          </h2>
          <p className="text-xl text-base-content/70 max-w-2xl mx-auto">
            Don't miss out on our limited-time offers and seasonal promotions
          </p>
        </div>

        <div className="space-y-16">
          {/* Flash Sales Section */}
          {flashSales && flashSales.length > 0 && (
            <div>
              <h3 className="text-2xl font-bold text-base-content mb-8 text-center">
                ⚡ Flash Sales
              </h3>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {flashSales.map((sale) => (
                  <div key={sale.id} className="card lg:card-side bg-gradient-to-r from-error to-warning text-white shadow-xl">
                    <figure className="lg:w-1/3">
                      <img
                        src={sale.image}
                        alt={sale.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </figure>
                    
                    <div className="card-body lg:w-2/3">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="card-title text-2xl font-bold mb-2">
                            {sale.title}
                          </h4>
                          <p className="text-white/90 mb-4">
                            {sale.description}
                          </p>
                          
                          {/* Discount Badge */}
                          <div className="inline-flex items-center bg-white text-error font-bold text-xl px-4 py-2 rounded-lg mb-4">
                            {sale.discount}% OFF
                          </div>
                        </div>
                      </div>

                      {/* Countdown Timer */}
                      {timeLeft[sale.id] && (
                        <div className="mb-6">
                          <div className="flex items-center gap-2 mb-3">
                            <ClockIcon className="w-5 h-5" />
                            <span className="font-semibold">Ends in:</span>
                          </div>
                          
                          <div className="grid grid-cols-4 gap-2 max-w-xs">
                            <div className="bg-white/20 rounded-lg p-3 text-center">
                              <div className="text-2xl font-bold">
                                {formatTime(timeLeft[sale.id].days)}
                              </div>
                              <div className="text-xs opacity-80">Days</div>
                            </div>
                            <div className="bg-white/20 rounded-lg p-3 text-center">
                              <div className="text-2xl font-bold">
                                {formatTime(timeLeft[sale.id].hours)}
                              </div>
                              <div className="text-xs opacity-80">Hours</div>
                            </div>
                            <div className="bg-white/20 rounded-lg p-3 text-center">
                              <div className="text-2xl font-bold">
                                {formatTime(timeLeft[sale.id].minutes)}
                              </div>
                              <div className="text-xs opacity-80">Min</div>
                            </div>
                            <div className="bg-white/20 rounded-lg p-3 text-center">
                              <div className="text-2xl font-bold">
                                {formatTime(timeLeft[sale.id].seconds)}
                              </div>
                              <div className="text-xs opacity-80">Sec</div>
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="card-actions">
                        <button className="btn btn-white text-error font-semibold hover:btn-neutral">
                          Shop Flash Sale
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Seasonal Offers Section */}
          {seasonalOffers && seasonalOffers.length > 0 && (
            <div>
              <h3 className="text-2xl font-bold text-base-content mb-8 text-center">
                🌟 Seasonal Collections
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {seasonalOffers.map((offer) => (
                  <div key={offer.id} className="card image-full shadow-xl">
                    <figure>
                      <img
                        src={offer.image}
                        alt={offer.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </figure>
                    
                    <div className="card-body justify-end">
                      <div className="bg-black/60 rounded-lg p-6 backdrop-blur-sm">
                        <h4 className="card-title text-white text-xl font-bold mb-3">
                          {offer.title}
                        </h4>
                        <p className="text-white/90 mb-4">
                          {offer.description}
                        </p>
                        
                        <div className="card-actions">
                          <Link 
                            href={offer.cta.href}
                            className="btn btn-primary btn-sm"
                          >
                            {offer.cta.text}
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Newsletter Signup with Offer */}
        <div className="mt-16 bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 lg:p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">
            Get Exclusive Deals
          </h3>
          <p className="text-xl opacity-90 mb-6 max-w-2xl mx-auto">
            Subscribe to our newsletter and get 15% off your first order plus early access to sales and new arrivals.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="input input-bordered flex-1 text-base-content"
              aria-label="Email for exclusive deals"
            />
            <button className="btn btn-white text-primary font-semibold px-8">
              Get 15% Off
            </button>
          </div>
          
          <p className="text-sm opacity-75 mt-4">
            * Valid for new subscribers only. Terms and conditions apply.
          </p>
        </div>
      </div>
    </section>
  )
}