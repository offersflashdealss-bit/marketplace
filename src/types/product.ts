export interface Product {
  id: string
  name: string
  brand: string
  price: number
  image_url: string
  description: string
  category?: string
  sub_category?: string
  features?: string[]
  specifications?: Record<string, string>
  images?: string[]
  stock_quantity?: number
  is_featured?: boolean
  created_at?: string
  updated_at?: string
}

export interface ProductVariant {
  id: string
  product_id: string
  type: 'color' | 'size' | 'material' | 'style'
  name: string
  value: string
  price_adjustment: number
  stock_quantity: number
  image_url?: string
}

export interface ProductReview {
  id: string
  product_id: string
  user_name: string
  rating: number
  comment: string
  created_at: string
}

export interface ProductFilter {
  category?: string
  sub_category?: string
  brand?: string
  price_min?: number
  price_max?: number
  sort_by?: 'price_asc' | 'price_desc' | 'name_asc' | 'name_desc' | 'created_at_desc'
  limit?: number
  offset?: number
}
