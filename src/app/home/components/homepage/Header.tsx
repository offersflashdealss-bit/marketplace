import React from 'react'

export function Header() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/[0.03] bg-[#0b0d12]/70 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <a href="#" className="flex items-center space-x-2 group">
            <div className="px-2.5 py-1.5 rounded-md border border-white/10 bg-white/[0.03]">
              <span
                className="text-white tracking-tight text-sm md:text-base font-semibold"
                style={{ letterSpacing: '-0.02em' }}
              >
                CX
              </span>
            </div>
            <span className="hidden md:inline text-sm text-white/70 group-hover:text-white transition">
              ChronoX Market
            </span>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#new" className="text-white/70 hover:text-white transition">
              New Arrivals
            </a>
            <a href="#watches" className="text-white/70 hover:text-white transition">
              Watches
            </a>
            <a href="#accessories" className="text-white/70 hover:text-white transition">
              Accessories
            </a>
            <a href="#perfume" className="text-white/70 hover:text-white transition">
              Perfumes
            </a>
            <a href="#stories" className="text-white/70 hover:text-white transition">
              Stories
            </a>
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <button className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-md border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] transition text-sm">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4.5 h-4.5 text-white/80"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </svg>
            <span className="text-white/70">Search</span>
          </button>
          <button
            className="p-2 rounded-md border border-white/10 hover:border-white/20 hover:bg-white/[0.04] transition"
            aria-label="Account"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5 text-white/80"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M20 21a8 8 0 1 0-16 0"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
          </button>
          <button
            className="relative p-2 rounded-md border border-white/10 hover:border-white/20 hover:bg-white/[0.04] transition"
            aria-label="Cart"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5 text-white/80"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <circle cx="8" cy="21" r="1"></circle>
              <circle cx="19" cy="21" r="1"></circle>
              <path d="M2 3h3l3.6 12.2a2 2 0 0 0 2 1.5h7.9a2 2 0 0 0 2-1.5l1.6-7.2H6.5"></path>
            </svg>
            <span className="absolute -top-1 -right-1 text-[10px] px-1.5 py-0.5 rounded-full bg-white text-black font-medium">
              3
            </span>
          </button>
        </div>
      </div>
    </header>
  )
}
