import React from 'react'

export function TrustBar() {
  return (
    <section className="border-white/10 border-b">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="flex items-center justify-center gap-2 text-xs text-white/70 py-2 rounded-md border border-white/10 bg-white/[0.02]">
            <span className="">2‑year warranty</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-xs text-white/70 py-2 rounded-md border border-white/10 bg-white/[0.02]">
            <span className="">Express shipping</span>
          </div>
          <div className="hidden sm:flex items-center justify-center gap-2 text-xs text-white/70 py-2 rounded-md border border-white/10 bg-white/[0.02]">
            <span>Secure checkout</span>
          </div>
        </div>
      </div>
    </section>
  )
}
