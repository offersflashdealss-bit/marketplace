'use client'

export function ProductHeader() {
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
              ChronoX
            </span>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#product" className="text-white/70 hover:text-white transition">
              Product
            </a>
            <a href="#specs" className="text-white/70 hover:text-white transition">
              Specifications
            </a>
            <a href="#reviews" className="text-white/70 hover:text-white transition">
              Reviews
            </a>
            <a href="#best-sellers" className="text-white/70 hover:text-white transition">
              Best Sellers
            </a>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <button
            className="p-2 rounded-md border border-white/10 hover:border-white/20 hover:bg-white/[0.04] transition"
            aria-label="Search"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5 text-white/80"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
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
              <path d="M3 3h2l.4 2M7 13h10l3-7H6.4"></path>
              <circle cx="9" cy="19" r="1"></circle>
              <circle cx="17" cy="19" r="1"></circle>
            </svg>
            <span className="absolute -top-1 -right-1 text-[10px] px-1.5 py-0.5 rounded-full bg-white text-black font-medium">
              2
            </span>
          </button>
        </div>
      </div>
    </header>
  )
}
