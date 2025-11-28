import React from 'react'

export function Newsletter() {
  return (
    <section className="border-t border-white/10 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-white">
              Join the Circle
            </h3>
            <p className="text-sm text-white/70 mt-1">
              Early access to drops, private sales, and styling guides.
            </p>
          </div>
          <form className="w-full md:w-auto flex items-center gap-2">
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full md:w-80 px-3 py-3 rounded-md bg-white/[0.04] border border-white/10 text-sm placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/10"
            />
            <button className="px-4 py-3 rounded-md bg-white text-black font-medium border border-black/10 hover:bg-white/90 transition">
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
