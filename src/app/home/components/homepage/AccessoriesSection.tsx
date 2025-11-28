import React from 'react'
import Image from 'next/image'

export function AccessoriesSection() {
  return (
    <section id="accessories" className="border-t border-white/10 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="flex items-end justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white">
            Finishing Touches
          </h2>
          <a href="#" className="text-sm text-white/70 hover:text-white transition">
            View all
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Accessory cards */}
          <article className="group rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent overflow-hidden">
            <div className="relative aspect-[4/5]">
              <Image
                src="https://images.unsplash.com/photo-1635151227785-429f420c6b9d?w=1080&q=80"
                alt="Sunglasses"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition"
                width={1080}
                height={1350}
              />
            </div>
            <div className="p-4">
              <h3 className="text-sm text-white/90">Milan Frames</h3>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-white font-medium">$69</span>
              </div>
              <button className="mt-3 w-full px-3 py-2 rounded-md border border-white/10 bg-white/[0.04] hover:bg-white/[0.06] text-sm transition">
                Add
              </button>
            </div>
          </article>

          <article className="group rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent overflow-hidden">
            <div className="relative aspect-[4/5]">
              <Image
                src="https://images.unsplash.com/photo-1516570161787-2fd917215a3d?q=80&w=1600&auto=format&fit=crop"
                alt="Leather wallet"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition"
                width={1600}
                height={2000}
              />
            </div>
            <div className="p-4">
              <h3 className="text-sm text-white/90">Florence Card Wallet</h3>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-white font-medium">$49</span>
              </div>
              <button className="mt-3 w-full px-3 py-2 rounded-md border border-white/10 bg-white/[0.04] hover:bg-white/[0.06] text-sm transition">
                Add
              </button>
            </div>
          </article>

          <article className="group rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent overflow-hidden">
            <div className="relative aspect-[4/5]">
              <Image
                src="https://images.unsplash.com/photo-1621619856624-42fd193a0661?w=1080&q=80"
                alt="Travel case"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition"
                width={1080}
                height={1350}
              />
            </div>
            <div className="p-4">
              <h3 className="text-sm text-white/90">Geneva Watch Roll</h3>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-white font-medium">$59</span>
              </div>
              <button className="mt-3 w-full px-3 py-2 rounded-md border border-white/10 bg-white/[0.04] hover:bg-white/[0.06] text-sm transition">
                Add
              </button>
            </div>
          </article>

          <article className="group rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent overflow-hidden">
            <div className="relative aspect-[4/5]">
              <Image
                src="https://images.unsplash.com/photo-1642615835477-d303d7dc9ee9?w=1080&q=80"
                alt="Strap kit"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition"
                width={1080}
                height={1350}
              />
            </div>
            <div className="p-4">
              <h3 className="text-sm text-white/90">Strap Kit — 20mm</h3>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-white font-medium">$39</span>
              </div>
              <button className="mt-3 w-full px-3 py-2 rounded-md border border-white/10 bg-white/[0.04] hover:bg-white/[0.06] text-sm transition">
                Add
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
