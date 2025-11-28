import React from 'react'
import Image from 'next/image'

export function HeroSection() {
  return (
    <section className="relative border-b border-white/10">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 right-10 w-72 h-72 rounded-full blur-3xl bg-white/[0.04]"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full blur-3xl bg-white/[0.03]"></div>
      </div>
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Narrowed left column for more darkspace */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          <div className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md border border-white/10 bg-white/[0.03] w-max text-[10px] md:text-[11px] text-white/60 tracking-[0.18em]">
            <span>New Season</span>
            <span className="text-white/30">•</span>
            <span className="">First‑copy luxury, curated</span>
          </div>
          <h1
            className="mt-4 text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-white"
            style={{ letterSpacing: '-0.02em' }}
          >
            Make every second legendary
          </h1>
          <p className="mt-3 text-white/70 text-sm md:text-base leading-7 md:leading-8 max-w-md">
            Discover hand‑picked first‑copy watches, refined accessories, and signature perfumes. A
            premium look and feel—without the premium markup.
          </p>
          <div className="flex gap-3 mt-8 gap-x-3 gap-y-3 items-center">
            <a
              href="#watches"
              className="inline-flex items-center gap-2 px-4 py-3 rounded-md bg-white text-black font-medium border border-black/10 hover:bg-white/90 hover:shadow-md active:scale-[0.99] transition"
              aria-label="Shop Watches"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4 -ml-0.5 text-black/80"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="8"></circle>
                <path d="M12 8v4l3 2"></path>
              </svg>
              <span className="">Shop Watches</span>
            </a>
            <a
              href="#collections"
              className="inline-flex items-center gap-2 px-4 py-3 rounded-md border border-white/15 bg-white/[0.02] hover:bg-white/[0.06] transition font-medium"
              aria-label="Explore All"
            >
              <span className="">Explore All</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4 text-white/80"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="M5 12h14"></path>
                <path d="m12 5 7 7-7 7"></path>
              </svg>
            </a>
          </div>
        </div>
        <div className="lg:col-span-7">
          <div className="relative aspect-[4/3] md:aspect-[5/3] rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent">
            <Image
              src="https://images.unsplash.com/photo-1621619856624-42fd193a0661?q=80&w=1600&auto=format&fit=crop"
              className="absolute inset-0 w-full h-full object-cover"
              alt="Luxury black steel watch on marble"
              width={1600}
              height={1200}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
