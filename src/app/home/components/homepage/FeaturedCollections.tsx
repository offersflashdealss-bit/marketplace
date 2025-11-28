import React from 'react'
import Image from 'next/image'

export function FeaturedCollections() {
  return (
    <section id="collections" className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
      <div className="flex items-end justify-between mb-6">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white">
          Featured Collections
        </h2>
        <a href="#" className="text-sm text-white/70 hover:text-white transition">
          View all
        </a>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        {/* Watches */}
        <a
          href="#watches"
          className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]"
        >
          <div className="aspect-[4/3]">
            <Image
              src="https://images.unsplash.com/photo-1621619856624-42fd193a0661?w=1080&q=80"
              alt="Luxury watches collection"
              className="w-full h-full object-cover group-hover:scale-[1.03] transition"
              width={1080}
              height={810}
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"></div>
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
            <div>
              <h3 className="text-white font-semibold tracking-tight">Watches</h3>
              <p className="text-xs text-white/70 mt-0.5">Automatic, quartz &amp; chronograph</p>
            </div>
            <div className="px-2.5 py-1.5 rounded-md border border-white/15 bg-white/[0.06] text-xs group-hover:bg-white group-hover:text-black transition">
              Shop
            </div>
          </div>
        </a>

        {/* Accessories */}
        <a
          href="#accessories"
          className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]"
        >
          <div className="aspect-[4/3]">
            <Image
              src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=1400&auto=format&fit=crop"
              alt="Luxury men accessories"
              className="w-full h-full object-cover group-hover:scale-[1.03] transition"
              width={1400}
              height={1050}
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"></div>
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
            <div className="">
              <h3 className="text-white font-semibold tracking-tight">Accessories</h3>
              <p className="text-xs text-white/70 mt-0.5">Bracelets, straps &amp; essentials</p>
            </div>
            <div className="px-2.5 py-1.5 rounded-md border border-white/15 bg-white/[0.06] text-xs group-hover:bg-white group-hover:text-black transition">
              Shop
            </div>
          </div>
        </a>

        {/* Perfumes */}
        <a
          href="#perfume"
          className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]"
        >
          <div className="aspect-[4/3]">
            <Image
              src="https://images.unsplash.com/photo-1642615835477-d303d7dc9ee9?w=1080&q=80"
              alt="Luxury perfumes"
              className="w-full h-full object-cover group-hover:scale-[1.03] transition"
              width={1080}
              height={810}
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"></div>
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
            <div>
              <h3 className="text-white font-semibold tracking-tight">Perfumes</h3>
              <p className="text-xs text-white/70 mt-0.5">Signature scents to define you</p>
            </div>
            <div className="px-2.5 py-1.5 rounded-md border border-white/15 bg-white/[0.06] text-xs group-hover:bg-white group-hover:text-black transition">
              Shop
            </div>
          </div>
        </a>
      </div>
    </section>
  )
}
