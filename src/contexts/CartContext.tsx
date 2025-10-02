'use client'

import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react'
import { Cart, CartItem, AddToCartRequest, UpdateCartItemRequest } from '@/types/cart'

interface CartState {
  cart: Cart | null
  isLoading: boolean
  error: string | null
}

type CartAction =
  | { type: 'LOAD_START' }
  | { type: 'LOAD_SUCCESS'; payload: Cart }
  | { type: 'LOAD_ERROR'; payload: string }
  | { type: 'ADD_ITEM_START' }
  | { type: 'ADD_ITEM_SUCCESS'; payload: CartItem }
  | { type: 'ADD_ITEM_ERROR'; payload: string }
  | { type: 'UPDATE_ITEM_SUCCESS'; payload: { itemId: string; quantity: number } }
  | { type: 'REMOVE_ITEM_SUCCESS'; payload: string }
  | { type: 'CLEAR_CART' }

interface CartContextType extends CartState {
  addToCart: (request: AddToCartRequest) => Promise<void>
  updateCartItem: (request: UpdateCartItemRequest) => Promise<void>
  removeCartItem: (itemId: string) => Promise<void>
  clearCart: () => void
  getCartTotal: () => number
  getCartItemCount: () => number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'LOAD_START':
    case 'ADD_ITEM_START':
      return { ...state, isLoading: true, error: null }
    
    case 'LOAD_SUCCESS':
      return { ...state, isLoading: false, cart: action.payload, error: null }
    
    case 'LOAD_ERROR':
    case 'ADD_ITEM_ERROR':
      return { ...state, isLoading: false, error: action.payload }
    
    case 'ADD_ITEM_SUCCESS':
      if (!state.cart) return state
      return {
        ...state,
        isLoading: false,
        cart: {
          ...state.cart,
          items: [...state.cart.items, action.payload],
          total_items: state.cart.total_items + action.payload.quantity,
          total_price: state.cart.total_price + (action.payload.product.price * action.payload.quantity)
        }
      }
    
    case 'UPDATE_ITEM_SUCCESS':
      if (!state.cart) return state
      const updatedItems = state.cart.items.map(item => 
        item.id === action.payload.itemId 
          ? { ...item, quantity: action.payload.quantity }
          : item
      )
      const newTotal = updatedItems.reduce((sum, item) => sum + item.quantity, 0)
      const newPrice = updatedItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0)
      
      return {
        ...state,
        cart: {
          ...state.cart,
          items: updatedItems,
          total_items: newTotal,
          total_price: newPrice
        }
      }
    
    case 'REMOVE_ITEM_SUCCESS':
      if (!state.cart) return state
      const filteredItems = state.cart.items.filter(item => item.id !== action.payload)
      const remainingTotal = filteredItems.reduce((sum, item) => sum + item.quantity, 0)
      const remainingPrice = filteredItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0)
      
      return {
        ...state,
        cart: {
          ...state.cart,
          items: filteredItems,
          total_items: remainingTotal,
          total_price: remainingPrice
        }
      }
    
    case 'CLEAR_CART':
      return {
        ...state,
        cart: state.cart ? {
          ...state.cart,
          items: [],
          total_items: 0,
          total_price: 0
        } : null
      }
    
    default:
      return state
  }
}

interface CartProviderProps {
  children: ReactNode
}

export function CartProvider({ children }: CartProviderProps) {
  const [state, dispatch] = useReducer(cartReducer, {
    cart: null,
    isLoading: false,
    error: null
  })

  // Load cart from localStorage on mount
  useEffect(() => {
    const loadCart = () => {
      try {
        dispatch({ type: 'LOAD_START' })
        const savedCart = localStorage.getItem('luxury-watch-cart')
        if (savedCart) {
          const cart = JSON.parse(savedCart)
          dispatch({ type: 'LOAD_SUCCESS', payload: cart })
        } else {
          // Initialize empty cart
          const emptyCart: Cart = {
            id: Date.now().toString(),
            items: [],
            total_items: 0,
            total_price: 0,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          }
          dispatch({ type: 'LOAD_SUCCESS', payload: emptyCart })
        }
      } catch (error) {
        dispatch({ type: 'LOAD_ERROR', payload: 'Failed to load cart' })
      }
    }

    loadCart()
  }, [])

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (state.cart) {
      localStorage.setItem('luxury-watch-cart', JSON.stringify(state.cart))
    }
  }, [state.cart])

  const addToCart = async (request: AddToCartRequest) => {
    try {
      dispatch({ type: 'ADD_ITEM_START' })
      
      // In a real app, this would be an API call
      // For now, we'll simulate with mock data
      const mockProduct = {
        id: request.product_id,
        name: 'Luxury Product',
        brand: 'Premium Brand',
        price: 5000,
        image_url: '/api/placeholder/300/300',
        description: 'A beautiful luxury timepiece'
      }

      const newItem: CartItem = {
        id: Date.now().toString(),
        product: mockProduct,
        quantity: request.quantity,
        added_at: new Date().toISOString()
      }

      dispatch({ type: 'ADD_ITEM_SUCCESS', payload: newItem })
    } catch (error) {
      dispatch({ type: 'ADD_ITEM_ERROR', payload: 'Failed to add item to cart' })
    }
  }

  const updateCartItem = async (request: UpdateCartItemRequest) => {
    try {
      dispatch({ type: 'UPDATE_ITEM_SUCCESS', payload: { itemId: request.item_id, quantity: request.quantity } })
    } catch (error) {
      console.error('Failed to update cart item:', error)
    }
  }

  const removeCartItem = async (itemId: string) => {
    try {
      dispatch({ type: 'REMOVE_ITEM_SUCCESS', payload: itemId })
    } catch (error) {
      console.error('Failed to remove cart item:', error)
    }
  }

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' })
  }

  const getCartTotal = () => {
    return state.cart?.total_price || 0
  }

  const getCartItemCount = () => {
    return state.cart?.total_items || 0
  }

  return (
    <CartContext.Provider value={{
      ...state,
      addToCart,
      updateCartItem,
      removeCartItem,
      clearCart,
      getCartTotal,
      getCartItemCount
    }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}