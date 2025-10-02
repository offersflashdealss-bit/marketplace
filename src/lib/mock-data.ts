// Mock data for multi-category marketplace
export interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  discount?: number
  rating: number
  reviewCount: number
  image: string
  category: string
  brand: string
  isNew?: boolean
  isBestSeller?: boolean
  isTrending?: boolean
  inStock: boolean
  stockCount?: number
  description: string
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string
  image: string
  productCount: number
  subcategories?: string[]
  trending?: boolean
}

export interface Brand {
  id: string
  name: string
  logo: string
  description: string
  featured: boolean
}

export interface Testimonial {
  id: string
  name: string
  avatar: string
  rating: number
  comment: string
  location: string
  verified: boolean
  productPurchased: string
  date: string
}

export interface BlogPost {
  id: string
  title: string
  excerpt: string
  image: string
  author: string
  publishedAt: string
  category: string
  readTime: string
}

// Mock Categories Data
export const mockCategories: Category[] = [
  {
    id: '1',
    name: 'Watches',
    slug: 'watches',
    description: 'Premium timepieces for every occasion',
    image: '/api/placeholder/400/300',
    productCount: 1250,
    subcategories: ['Luxury', 'Sport', 'Smart', 'Dress', 'Vintage'],
    trending: true
  },
  {
    id: '2',
    name: 'Perfumes',
    slug: 'perfumes',
    description: 'Exquisite fragrances from top brands',
    image: '/api/placeholder/400/300',
    productCount: 850,
    subcategories: ['Men', 'Women', 'Unisex', 'Luxury', 'Designer'],
    trending: true
  },
  {
    id: '3',
    name: 'Goggles',
    slug: 'goggles',
    description: 'Premium eyewear and protective goggles',
    image: '/api/placeholder/400/300',
    productCount: 650,
    subcategories: ['Sunglasses', 'Swimming', 'Safety', 'Sports', 'Fashion']
  },
  {
    id: '4',
    name: 'Accessories',
    slug: 'accessories',
    description: 'Luxury accessories to complement your style',
    image: '/api/placeholder/400/300',
    productCount: 2100,
    subcategories: ['Jewelry', 'Bags', 'Belts', 'Wallets', 'Tech']
  }
]

// Mock Products Data
export const mockProducts: Product[] = [
  // Watches
  {
    id: 'w1',
    name: 'Rolex Submariner Date',
    price: 12500,
    rating: 4.9,
    reviewCount: 342,
    image: '/api/placeholder/300/300',
    category: 'watches',
    brand: 'Rolex',
    isBestSeller: true,
    inStock: true,
    stockCount: 3,
    description: 'Iconic diving watch with exceptional precision'
  },
  {
    id: 'w2',
    name: 'Omega Speedmaster Professional',
    price: 6500,
    rating: 4.8,
    reviewCount: 228,
    image: '/api/placeholder/300/300',
    category: 'watches',
    brand: 'Omega',
    isTrending: true,
    inStock: true,
    description: 'Legendary moonwatch with chronograph function'
  },
  {
    id: 'w3',
    name: 'TAG Heuer Formula 1',
    price: 1200,
    originalPrice: 1500,
    discount: 20,
    rating: 4.6,
    reviewCount: 156,
    image: '/api/placeholder/300/300',
    category: 'watches',
    brand: 'TAG Heuer',
    inStock: true,
    description: 'Sport racing-inspired timepiece'
  },
  
  // Perfumes
  {
    id: 'p1',
    name: 'Chanel No. 5 Eau de Parfum',
    price: 150,
    rating: 4.7,
    reviewCount: 892,
    image: '/api/placeholder/300/300',
    category: 'perfumes',
    brand: 'Chanel',
    isBestSeller: true,
    inStock: true,
    description: 'Timeless classic fragrance for women'
  },
  {
    id: 'p2',
    name: 'Tom Ford Black Orchid',
    price: 180,
    rating: 4.8,
    reviewCount: 445,
    image: '/api/placeholder/300/300',
    category: 'perfumes',
    brand: 'Tom Ford',
    isNew: true,
    inStock: true,
    description: 'Luxurious unisex fragrance with bold character'
  },
  {
    id: 'p3',
    name: 'Dior Sauvage',
    price: 120,
    rating: 4.9,
    reviewCount: 1205,
    image: '/api/placeholder/300/300',
    category: 'perfumes',
    brand: 'Dior',
    isTrending: true,
    inStock: true,
    description: 'Fresh and powerful men\'s fragrance'
  },
  
  // Goggles
  {
    id: 'g1',
    name: 'Ray-Ban Aviator Classic',
    price: 200,
    rating: 4.6,
    reviewCount: 567,
    image: '/api/placeholder/300/300',
    category: 'goggles',
    brand: 'Ray-Ban',
    isBestSeller: true,
    inStock: true,
    description: 'Iconic aviator sunglasses'
  },
  {
    id: 'g2',
    name: 'Oakley Holbrook XL',
    price: 180,
    rating: 4.5,
    reviewCount: 234,
    image: '/api/placeholder/300/300',
    category: 'goggles',
    brand: 'Oakley',
    inStock: true,
    description: 'Sport lifestyle sunglasses'
  },
  
  // Accessories
  {
    id: 'a1',
    name: 'Hermès H Belt',
    price: 850,
    rating: 4.8,
    reviewCount: 123,
    image: '/api/placeholder/300/300',
    category: 'accessories',
    brand: 'Hermès',
    isBestSeller: true,
    inStock: true,
    stockCount: 5,
    description: 'Luxury leather belt with iconic H buckle'
  },
  {
    id: 'a2',
    name: 'Louis Vuitton Neverfull MM',
    price: 2100,
    rating: 4.9,
    reviewCount: 456,
    image: '/api/placeholder/300/300',
    category: 'accessories',
    brand: 'Louis Vuitton',
    isNew: true,
    inStock: true,
    description: 'Iconic tote bag in Damier Ebene canvas'
  }
]

// Mock Brands Data
export const mockBrands: Brand[] = [
  { id: 'rolex', name: 'Rolex', logo: '/api/placeholder/150/80', description: 'Swiss luxury brand', featured: true },
  { id: 'omega', name: 'Omega', logo: '/api/placeholder/150/80', description: 'Swiss luxury timepieces', featured: true },
  { id: 'chanel', name: 'Chanel', logo: '/api/placeholder/150/80', description: 'French luxury fashion house', featured: true },
  { id: 'dior', name: 'Dior', logo: '/api/placeholder/150/80', description: 'French luxury goods company', featured: true },
  { id: 'rayban', name: 'Ray-Ban', logo: '/api/placeholder/150/80', description: 'Iconic eyewear brand', featured: true },
  { id: 'hermes', name: 'Hermès', logo: '/api/placeholder/150/80', description: 'French luxury goods manufacturer', featured: true }
]

// Mock Testimonials
export const mockTestimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    avatar: '/api/placeholder/60/60',
    rating: 5,
    comment: 'Amazing quality and fast shipping. The watch exceeded my expectations!',
    location: 'New York, USA',
    verified: true,
    productPurchased: 'Omega Speedmaster',
    date: '2024-01-15'
  },
  {
    id: '2',
    name: 'Michael Chen',
    avatar: '/api/placeholder/60/60',
    rating: 5,
    comment: 'Best marketplace for luxury items. Authentic products and excellent service.',
    location: 'London, UK',
    verified: true,
    productPurchased: 'Chanel No. 5',
    date: '2024-01-10'
  },
  {
    id: '3',
    name: 'Emma Williams',
    avatar: '/api/placeholder/60/60',
    rating: 4,
    comment: 'Great selection and competitive prices. Will definitely shop again.',
    location: 'Sydney, Australia',
    verified: true,
    productPurchased: 'Ray-Ban Aviator',
    date: '2024-01-08'
  }
]

// Mock Blog Posts
export const mockBlogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Complete Guide to Luxury Product Investment',
    excerpt: 'Discover which luxury products hold their value best and make smart investment decisions.',
    image: '/api/placeholder/400/250',
    author: 'James Parker',
    publishedAt: '2024-01-20',
    category: 'Watches',
    readTime: '8 min read'
  },
  {
    id: '2',
    title: 'Choosing the Perfect Fragrance for Every Season',
    excerpt: 'Learn how to select fragrances that complement each season and occasion.',
    image: '/api/placeholder/400/250',
    author: 'Sophie Laurent',
    publishedAt: '2024-01-18',
    category: 'Perfumes',
    readTime: '6 min read'
  },
  {
    id: '3',
    title: 'Eyewear Trends 2024: What\'s Hot This Year',
    excerpt: 'Explore the latest trends in luxury eyewear and find your perfect style.',
    image: '/api/placeholder/400/250',
    author: 'Alex Rodriguez',
    publishedAt: '2024-01-15',
    category: 'Goggles',
    readTime: '5 min read'
  }
]

// Hero Banners Data
export const mockHeroBanners = [
  {
    id: '1',
    title: 'Discover Premium Timepieces',
    subtitle: 'Luxury Watches from World\'s Finest Brands',
    description: 'Explore our curated collection of authentic luxury products with worldwide shipping and comprehensive warranties.',
    image: '/api/placeholder/1920/800',
    cta: {
      primary: { text: 'Shop Watches', href: '/watches' },
      secondary: { text: 'Learn More', href: '/about' }
    },
    theme: 'dark'
  },
  {
    id: '2',
    title: 'Exquisite Fragrances',
    subtitle: 'Premium Perfumes & Colognes',
    description: 'Discover signature scents from luxury brands that define elegance and sophistication.',
    image: '/api/placeholder/1920/800',
    cta: {
      primary: { text: 'Shop Perfumes', href: '/perfumes' },
      secondary: { text: 'Fragrance Guide', href: '/fragrance-guide' }
    },
    theme: 'light'
  },
  {
    id: '3',
    title: 'Luxury Accessories',
    subtitle: 'Complete Your Look',
    description: 'Premium accessories, eyewear, and more to complement your distinctive style.',
    image: '/api/placeholder/1920/800',
    cta: {
      primary: { text: 'Shop Accessories', href: '/accessories' },
      secondary: { text: 'Style Guide', href: '/style-guide' }
    },
    theme: 'gradient'
  }
]

// Promotional Data
export const mockPromotions = {
  flashSales: [
    {
      id: '1',
      title: 'Flash Sale: 30% Off Designer Watches',
      description: 'Limited time offer on selected luxury timepieces',
      discount: 30,
      endTime: '2024-02-01T23:59:59',
      image: '/api/placeholder/300/200'
    }
  ],
  seasonalOffers: [
    {
      id: '1',
      title: 'Winter Collection 2024',
      description: 'Discover our curated winter selection',
      image: '/api/placeholder/600/300',
      cta: { text: 'Explore Collection', href: '/collections/winter' }
    }
  ]
}

// Trust Indicators
export const trustIndicators = [
  { icon: '🚚', title: 'Free Shipping', description: 'On orders over $500' },
  { icon: '↩️', title: '30-Day Returns', description: 'Easy return policy' },
  { icon: '👥', title: '2M+ Customers', description: 'Trusted worldwide' },
  { icon: '🔒', title: 'Secure Payment', description: 'SSL encrypted checkout' },
  { icon: '✅', title: 'Authentic Products', description: '100% genuine guarantee' },
  { icon: '📞', title: '24/7 Support', description: 'Customer service' }
]