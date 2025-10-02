'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ChevronLeftIcon, ChevronRightIcon, PlayIcon } from '@heroicons/react/24/outline'
import LazyImage from '@/components/ui/LazyImage'

interface HeroBanner {
  id: string
  title: string
  subtitle: string
  description: string
  image: string
  cta: {
    primary: { text: string; href: string }
    secondary: { text: string; href: string }
  }
  theme: 'dark' | 'light' | 'gradient'
}

interface HeroSectionProps {
  banners: HeroBanner[]
  autoPlay?: boolean
  interval?: number
}

const HeroSection = ({ 
  banners, 
  autoPlay = true, 
  interval = 5000 
}: HeroSectionProps) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(autoPlay)

  // Auto-play functionality
  useEffect(() => {
    if (!isPlaying || banners.length <= 1) return

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length)
    }, interval)

    return () => clearInterval(timer)
  }, [currentIndex, isPlaying, banners.length, interval])

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
  }

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + banners.length) % banners.length)
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % banners.length)
  }

  const toggleAutoPlay = () => {
    setIsPlaying(!isPlaying)
  }

  if (!banners || banners.length === 0) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-base-content">Welcome to LuxeMarket</h1>
          <p className="text-lg text-base-content/70 mt-4">Premium marketplace for luxury goods</p>
        </div>
      </div>
    )
  }

  const currentBanner = banners[currentIndex]
  const themeClasses = {
    dark: 'text-white',
    light: 'text-base-content',
    gradient: 'text-white'
  }

  const backgroundClasses = {
    dark: 'bg-gradient-to-br from-neutral to-base-300',
    light: 'bg-gradient-to-br from-base-100 to-base-200', 
    gradient: 'bg-gradient-to-br from-primary to-secondary'
  }

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background Images with Smooth Transitions */}
      <div className="absolute inset-0">
        {banners.map((banner, index) => (
          <div
            key={banner.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <LazyImage
              src={banner.image}
              alt={banner.title}
              fill
              priority={index === 0}
              sizes="100vw"
              className=""
            />
            {/* Overlay */}
            <div className={`absolute inset-0 ${backgroundClasses[banner.theme]} opacity-40`} />
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      {banners.length > 1 && (
        <>
          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 btn btn-circle btn-ghost bg-black/20 hover:bg-black/40 text-white border-none"
            aria-label="Previous slide"
          >
            <ChevronLeftIcon className="w-6 h-6" />
          </button>
          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 btn btn-circle btn-ghost bg-black/20 hover:bg-black/40 text-white border-none"
            aria-label="Next slide"
          >
            <ChevronRightIcon className="w-6 h-6" />
          </button>
        </>
      )}

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex items-center">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className={`text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight ${themeClasses[currentBanner.theme]}`}>
              {currentBanner.title}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary mt-4">
                {currentBanner.subtitle}
              </span>
            </h1>
            
            <p className={`text-lg md:text-xl leading-relaxed mb-8 max-w-2xl mx-auto opacity-90 ${themeClasses[currentBanner.theme]}`}>
              {currentBanner.description}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                href={currentBanner.cta.primary.href}
                className="btn btn-primary btn-lg px-8 min-w-[200px]"
              >
                {currentBanner.cta.primary.text}
              </Link>
              <Link 
                href={currentBanner.cta.secondary.href}
                className="btn btn-outline btn-lg px-8 min-w-[200px] text-current border-current hover:bg-current hover:text-base-100"
              >
                {currentBanner.cta.secondary.text}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      {banners.length > 1 && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
          <div className="flex items-center gap-4">
            {/* Dots */}
            <div className="flex gap-2">
              {banners.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex 
                      ? 'bg-white scale-125' 
                      : 'bg-white/50 hover:bg-white/75'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            {/* Auto-play Control */}
            <button
              onClick={toggleAutoPlay}
              className="btn btn-circle btn-sm btn-ghost bg-black/20 hover:bg-black/40 text-white border-none ml-4"
              aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
            >
              {isPlaying ? (
                <div className="w-3 h-3">
                  <div className="flex gap-1">
                    <div className="w-1 h-3 bg-current"></div>
                    <div className="w-1 h-3 bg-current"></div>
                  </div>
                </div>
              ) : (
                <PlayIcon className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      )}

      {/* Progress Bar */}
      {banners.length > 1 && isPlaying && (
        <div className="absolute bottom-0 left-0 w-full h-1 bg-black/20">
          <div 
            className="h-full bg-primary transition-all duration-300 ease-linear"
            style={{
              width: `${((currentIndex + 1) / banners.length) * 100}%`
            }}
          />
        </div>
      )}
    </section>
  )
}

export default HeroSection