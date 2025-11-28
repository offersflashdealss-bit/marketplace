import React from 'react'

export function BenefitsSection() {
  return (
    <section className="border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        <div className="rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-5">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-md bg-emerald-500/10 border border-emerald-500/20">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4.5 h-4.5 text-emerald-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M12 3l7 4v5c0 5-3.5 8-7 9-3.5-1-7-4-7-9V7l7-4z"></path>
                <path d="M9 12l2 2 4-4"></path>
              </svg>
            </div>
            <div>
              <h3 className="text-sm font-medium text-white">2‑year warranty</h3>
              <p className="text-sm text-white/70 mt-1">
                Covered for manufacturing and workmanship issues.
              </p>
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-5">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-md bg-sky-500/10 border border-sky-500/20">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4.5 h-4.5 text-sky-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M3 7h11v8H3z"></path>
                <path d="M14 10h4l4 3v2h-8z"></path>
                <circle cx="7.5" cy="17.5" r="1.5"></circle>
                <circle cx="18.5" cy="17.5" r="1.5"></circle>
              </svg>
            </div>
            <div>
              <h3 className="text-sm font-medium text-white">Express shipping</h3>
              <p className="text-sm text-white/70 mt-1">Insured and tracked to most countries.</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-5">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-md bg-violet-500/10 border border-violet-500/20">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4.5 h-4.5 text-violet-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <rect x="5" y="10" width="14" height="10" rx="2"></rect>
                <path d="M8 10V7a4 4 0 1 1 8 0v3"></path>
              </svg>
            </div>
            <div>
              <h3 className="text-sm font-medium text-white">Secure checkout</h3>
              <p className="text-sm text-white/70 mt-1">
                SSL encryption with Apple Pay, PayPal and cards.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
