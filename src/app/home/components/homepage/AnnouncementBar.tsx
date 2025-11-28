import React from 'react'

export function AnnouncementBar() {
  return (
    <div className="w-full bg-white/[0.03] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-2 flex items-center justify-center gap-2 text-xs md:text-sm text-white/80">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-4 h-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M3 5h18v10H3z"></path>
          <path d="M7 21h10"></path>
          <path d="M12 15v6"></path>
        </svg>
        <span className="tracking-tight">
          Free express shipping on orders over $200 • 30‑day easy returns
        </span>
      </div>
    </div>
  )
}
