import { Product } from './product'

export interface CartItem {
  id: string
  product: Product
  quantity: number
  added_at: string
}

export interface Cart {
  id: string
  items: CartItem[]
  session_id?: string | null
  user_id?: string | null
  total_items: number
  total_price: number
  created_at: string
  updated_at: string
}

export interface AddToCartRequest {
  product_id: string
  quantity: number
}

export interface UpdateCartItemRequest {
  item_id: string
  quantity: number
}

export interface CartSummary {
  subtotal: number
  tax: number
  shipping: number
  total: number
  currency: string
}
