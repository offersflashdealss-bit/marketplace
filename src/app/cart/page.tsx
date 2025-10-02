import { Metadata } from 'next'
import { Suspense } from 'react'
import CartPageClient from '@/components/pages/CartPageClient'
import SkipNavigation from '@/components/ui/SkipNavigation'

export const metadata: Metadata = {
  title: 'Shopping Cart | LuxeMarket',
  description: 'Review and manage items in your shopping cart. Secure checkout with premium products.',
  keywords: ['luxury products', 'shopping cart', 'checkout', 'premium goods'],
  openGraph: {
    title: 'Shopping Cart | LuxeMarket',
    description: 'Review and manage items in your shopping cart.',
    type: 'website',
  },
}

export default function CartPage() {
  return (
    <>
      <SkipNavigation />
      <main className="min-h-screen bg-slate-50">
        <div className="container mx-auto px-4 py-8">
          <Suspense fallback={
            <div className="animate-pulse">
              <div className="h-8 bg-gray-200 rounded-md w-48 mb-8"></div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-4">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="h-32 bg-gray-200 rounded-lg"></div>
                  ))}
                </div>
                <div className="h-64 bg-gray-200 rounded-lg"></div>
              </div>
            </div>
          }>
            <CartPageClient />
          </Suspense>
        </div>
      </main>
    </>
  )
}