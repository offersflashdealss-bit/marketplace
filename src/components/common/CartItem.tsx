'use client'

import { useState } from 'react'
import { useCart } from '@/contexts/CartContext'
import { CartItem as CartItemType } from '@/types/cart'
import { Minus, Plus, X, Heart } from 'lucide-react'
import Image from 'next/image'
import { formatPrice } from '@/lib/utils'

interface CartItemProps {
  item: CartItemType
}

export default function CartItem({ item }: CartItemProps) {
  const { updateCartItem, removeCartItem } = useCart()
  const [isUpdating, setIsUpdating] = useState(false)
  const [isRemoving, setIsRemoving] = useState(false)

  const handleQuantityChange = async (newQuantity: number) => {
    if (newQuantity < 1) return
    
    setIsUpdating(true)
    try {
      await updateCartItem({
        item_id: item.id,
        quantity: newQuantity
      })
    } finally {
      setIsUpdating(false)
    }
  }

  const handleRemove = async () => {
    setIsRemoving(true)
    try {
      await removeCartItem(item.id)
    } finally {
      setIsRemoving(false)
    }
  }

  const itemTotal = item.product.price * item.quantity

  return (
    <div className={`p-6 transition-opacity ${isRemoving ? 'opacity-50' : ''}`}>
      <div className="flex items-start space-x-4">
        {/* Product Image */}
        <div className="flex-shrink-0">
          <div className="relative w-24 h-24 rounded-lg overflow-hidden bg-gray-100">
            <Image
              src={item.product.image_url}
              alt={item.product.name}
              fill
              className="object-cover"
              sizes="(max-width: 96px) 100vw, 96px"
            />
          </div>
        </div>

        {/* Product Details */}
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 truncate">
                {item.product.name}
              </h3>
              <p className="text-sm text-gray-600 mt-1">{item.product.brand}</p>
              <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                {item.product.description}
              </p>
            </div>
            
            {/* Actions */}
            <div className="flex items-center space-x-2 ml-4">
              <button
                onClick={handleRemove}
                disabled={isRemoving}
                className="p-2 text-gray-400 hover:text-red-500 transition-colors disabled:opacity-50"
                title="Remove from cart"
              >
                <X className="w-4 h-4" />
              </button>
              <button
                className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                title="Add to wishlist"
              >
                <Heart className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Price and Quantity */}
          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center space-x-4">
              {/* Quantity Controls */}
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button
                  onClick={() => handleQuantityChange(item.quantity - 1)}
                  disabled={item.quantity <= 1 || isUpdating}
                  className="p-2 text-gray-500 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 py-2 text-gray-900 font-medium min-w-[3rem] text-center">
                  {item.quantity}
                </span>
                <button
                  onClick={() => handleQuantityChange(item.quantity + 1)}
                  disabled={isUpdating}
                  className="p-2 text-gray-500 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Price */}
            <div className="text-right">
              <div className="text-lg font-bold text-gray-900">
                {formatPrice(itemTotal)}
              </div>
              {item.quantity > 1 && (
                <div className="text-sm text-gray-500">
                  {formatPrice(item.product.price)} each
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}