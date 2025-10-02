'use client'

import { useState } from 'react'
import { Cart } from '@/types/cart'
import { formatPrice } from '@/lib/utils'
import { Shield, Truck, RotateCcw, CreditCard } from 'lucide-react'
import Link from 'next/link'

interface CartSummaryProps {
  cart: Cart
}

export default function CartSummary({ cart }: CartSummaryProps) {
  const [promoCode, setPromoCode] = useState('')
  const [isApplyingPromo, setIsApplyingPromo] = useState(false)
  const [promoDiscount, setPromoDiscount] = useState(0)

  const subtotal = cart.total_price
  const shipping = subtotal >= 1000 ? 0 : 25 // Free shipping over $1000
  const tax = subtotal * 0.08 // 8% tax
  const total = subtotal - promoDiscount + shipping + tax

  const handleApplyPromo = async () => {
    if (!promoCode.trim()) return
    
    setIsApplyingPromo(true)
    // Simulate API call
    setTimeout(() => {
      if (promoCode.toLowerCase() === 'luxury10') {
        setPromoDiscount(subtotal * 0.1) // 10% discount
      }
      setIsApplyingPromo(false)
    }, 1000)
  }

  const trustBadges = [
    {
      icon: Shield,
      title: 'Secure Payment',
      description: 'SSL encrypted checkout'
    },
    {
      icon: Truck,
      title: 'Free Shipping',
      description: 'On orders over $1,000'
    },
    {
      icon: RotateCcw,
      title: '30-Day Returns',
      description: 'Easy returns & exchanges'
    },
    {
      icon: CreditCard,
      title: 'Payment Options',
      description: 'Multiple payment methods'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Order Summary */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Order Summary</h2>
        
        <div className="space-y-4">
          <div className="flex justify-between text-gray-600">
            <span>Subtotal ({cart.total_items} items)</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          
          {promoDiscount > 0 && (
            <div className="flex justify-between text-green-600">
              <span>Promo Code Discount</span>
              <span>-{formatPrice(promoDiscount)}</span>
            </div>
          )}
          
          <div className="flex justify-between text-gray-600">
            <span>Shipping</span>
            <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
          </div>
          
          <div className="flex justify-between text-gray-600">
            <span>Tax</span>
            <span>{formatPrice(tax)}</span>
          </div>
          
          <div className="border-t border-gray-200 pt-4">
            <div className="flex justify-between text-lg font-bold text-gray-900">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>
        </div>

        {/* Promo Code */}
        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="flex space-x-2">
            <input
              type="text"
              placeholder="Promo code"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
            />
            <button
              onClick={handleApplyPromo}
              disabled={isApplyingPromo || !promoCode.trim()}
              className="px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isApplyingPromo ? 'Applying...' : 'Apply'}
            </button>
          </div>
          {promoCode.toLowerCase() === 'luxury10' && promoDiscount > 0 && (
            <p className="text-sm text-green-600 mt-2">✓ Promo code applied successfully!</p>
          )}
        </div>

        {/* Checkout Button */}
        <div className="mt-6 pt-6 border-t border-gray-200">
          <Link
            href="/checkout"
            className="w-full bg-slate-900 text-white py-4 px-6 rounded-lg font-semibold hover:bg-slate-800 transition-colors text-center block"
          >
            Proceed to Checkout
          </Link>
          <p className="text-xs text-gray-500 text-center mt-2">
            Secure checkout with SSL encryption
          </p>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Why Shop With Us</h3>
        <div className="space-y-4">
          {trustBadges.map((badge, index) => {
            const Icon = badge.icon
            return (
              <div key={index} className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center">
                  <Icon className="w-4 h-4 text-slate-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900 text-sm">{badge.title}</p>
                  <p className="text-xs text-gray-500">{badge.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Free Shipping Progress */}
      {shipping > 0 && (
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl border border-amber-200 p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-amber-800">
              Free Shipping Progress
            </span>
            <span className="text-sm text-amber-600">
              {formatPrice(1000 - subtotal)} away
            </span>
          </div>
          <div className="w-full bg-amber-200 rounded-full h-2">
            <div 
              className="bg-amber-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${Math.min((subtotal / 1000) * 100, 100)}%` }}
            />
          </div>
          <p className="text-xs text-amber-700 mt-2">
            Add {formatPrice(1000 - subtotal)} more to qualify for free shipping
          </p>
        </div>
      )}
    </div>
  )
}