import React from 'react'
import Image from 'next/image'

export function WatchesSpotlight() {
  return (
    <section id="watches" className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
      <div className="flex items-end justify-between mb-6">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white">
          Precision Timepieces
        </h2>
        <a href="#" className="text-sm text-white/70 hover:text-white transition">
          View all
        </a>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5">
          <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-white/[0.03]">
            <div className="aspect-[4/5] md:aspect-[4/4]">
              <Image
                src="https://images.unsplash.com/photo-1621619856624-42fd193a0661?w=1080&q=80"
                className="w-full h-full object-cover"
                alt="Dial macro detail"
                width={1080}
                height={1080}
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/70 via-black/20 to-transparent">
              <h3 className="text-white font-semibold tracking-tight">The Detail Obsession</h3>
              <p className="text-xs text-white/70 mt-1">
                Sapphire, ceramic, and 10ATM resistance—because details decide everything.
              </p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* mini card 1 */}
          <article className="group rounded-xl border border-white/10 bg-white/[0.03] overflow-hidden">
            <div className="relative aspect-[4/3]">
              <Image
                src="https://images.unsplash.com/photo-1526045478516-99145907023c?q=80&w=1400&auto=format&fit=crop"
                alt="Sapphire caseback"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition"
                width={1400}
                height={1050}
              />
              <button
                className="absolute top-3 right-3 p-2 rounded-md border border-white/10 bg-black/30 hover:bg-black/50 transition"
                aria-label="Wishlist"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4.5 h-4.5 text-white/90"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M19 14.5 12 21l-7-6.5a5 5 0 1 1 7-7 5 5 0 0 1 7 7Z"></path>
                </svg>
              </button>
            </div>
            <div className="p-4">
              <h4 className="text-sm text-white/90">CX Sapphire Caseback</h4>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-white font-medium">$699</span>
              </div>
              <button className="mt-3 w-full px-3 py-2 rounded-md border border-white/10 bg-white/[0.04] hover:bg-white/[0.06] text-sm transition">
                Add
              </button>
            </div>
          </article>

          {/* mini card 2 */}
          <article className="group rounded-xl border border-white/10 bg-white/[0.03] overflow-hidden">
            <div className="relative aspect-[4/3]">
              <Image
                src="https://images.unsplash.com/photo-1526045612212-70caf35c14df?q=80&w=1400&auto=format&fit=crop"
                alt="Ceramic bezel diver"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition"
                width={1400}
                height={1050}
              />
            </div>
            <div className="p-4">
              <h4 className="text-sm text-white/90">Ceramic Diver 200</h4>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-white font-medium">$719</span>
              </div>
              <button className="mt-3 w-full px-3 py-2 rounded-md border border-white/10 bg-white/[0.04] hover:bg-white/[0.06] text-sm transition">
                Add
              </button>
            </div>
          </article>

          {/* mini card 3 */}
          <article className="group rounded-xl border border-white/10 bg-white/[0.03] overflow-hidden">
            <div className="relative aspect-[4/3]">
              <Image
                src="https://images.unsplash.com/photo-1642615835477-d303d7dc9ee9?w=1080&q=80"
                alt="Chronograph"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition"
                width={1080}
                height={810}
              />
            </div>
            <div className="p-4">
              <h4 className="text-sm text-white/90">Aero Chronograph</h4>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-white font-medium">$689</span>
              </div>
              <button className="mt-3 w-full px-3 py-2 rounded-md border border-white/10 bg-white/[0.04] hover:bg-white/[0.06] text-sm transition">
                Add
              </button>
            </div>
          </article>

          {/* mini card 4 */}
          <article className="group rounded-xl border border-white/10 bg-white/[0.03] overflow-hidden">
            <div className="relative aspect-[4/3]">
              <Image
                src="https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=1400&auto=format&fit=crop"
                alt="Steel bracelet"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition"
                width={1400}
                height={1050}
              />
            </div>
            <div className="p-4">
              <h4 className="text-sm text-white/90">Steel Bracelet Pro</h4>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-white font-medium">$79</span>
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
