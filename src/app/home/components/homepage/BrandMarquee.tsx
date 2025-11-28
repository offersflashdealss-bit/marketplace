import React from 'react'

export function BrandMarquee() {
  return (
    <section className="border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 flex items-center justify-between gap-6 overflow-x-auto whitespace-nowrap text-xs text-white/50">
        <span className="px-2 py-1 rounded border border-white/10 bg-white/[0.02] tracking-tight">
          CX Select
        </span>
                <span className="px-3 py-1 rounded-full text-xs border border-white/10 bg-white/[0.03]">
          Editor&apos;s Choice
        </span>
        <span className="px-2 py-1 rounded border border-white/10 bg-white/[0.02] tracking-tight">
          Limited Batch
        </span>
        <span className="px-2 py-1 rounded border border-white/10 bg-white/[0.02] tracking-tight">
          Member Exclusive
        </span>
        <span className="px-2 py-1 rounded border border-white/10 bg-white/[0.02] tracking-tight">
          Restocked
        </span>
      </div>
    </section>
  )
}
