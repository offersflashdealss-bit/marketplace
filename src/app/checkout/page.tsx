import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Checkout | Luxury Watch Marketplace',
  description: 'Complete your luxury watch purchase with our secure checkout process.',
}

export default function CheckoutPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-16">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Checkout Coming Soon
            </h1>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              We're working on a secure checkout experience for your luxury watch purchases.
            </p>
            <Link 
              href="/cart"
              className="inline-flex items-center px-8 py-4 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors font-medium"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Cart
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}