'use client'

import { Inter } from 'next/font/google'
import { ConvexProvider, ConvexReactClient } from 'convex/react'

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-inter',
})

const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL!)

export default function DesignFirstLayout({ children }: { children: React.ReactNode }) {
  return (
    <ConvexProvider client={convex}>
      <div
        className={`${inter.variable} font-sans bg-[#0b0d12] text-white/90 antialiased min-h-screen`}
        style={{
          fontFamily:
            'var(--font-inter), ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial',
        }}
      >
        {children}
      </div>
    </ConvexProvider>
  )
}
