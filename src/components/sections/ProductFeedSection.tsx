'use client';

import { useState } from 'react';

interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  featured: boolean;
  inStock: boolean;
  rating: number;
  reviews: number;
}

const ProductFeedSection = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  const products: Product[] = [
    {
      id: 1,
      name: "Submariner Date",
      brand: "Rolex",
      price: 13950,
      image: "/images/rolex-submariner.jpg",
      category: "sport",
      featured: true,
      inStock: true,
      rating: 4.9,
      reviews: 247
    },
    {
      id: 2,
      name: "Nautilus 5711/1A",
      brand: "Patek Philippe", 
      price: 125000,
      originalPrice: 89000,
      image: "/images/patek-nautilus.jpg",
      category: "luxury",
      featured: true,
      inStock: false,
      rating: 5.0,
      reviews: 89
    },
    {
      id: 3,
      name: "Royal Oak Chronograph",
      brand: "Audemars Piguet",
      price: 89500,
      image: "/images/ap-royal-oak.jpg",
      category: "luxury",
      featured: true,
      inStock: true,
      rating: 4.8,
      reviews: 156
    },
    {
      id: 4,
      name: "Speedmaster Moonwatch",
      brand: "Omega",
      price: 6850,
      image: "/images/omega-speedmaster.jpg",
      category: "sport",
      featured: false,
      inStock: true,
      rating: 4.7,
      reviews: 342
    },
    {
      id: 5,
      name: "Datejust 36",
      brand: "Rolex",
      price: 8550,
      image: "/images/rolex-datejust.jpg",
      category: "dress",
      featured: false,
      inStock: true,
      rating: 4.8,
      reviews: 198
    },
    {
      id: 6,
      name: "Calatrava 5196P",
      brand: "Patek Philippe",
      price: 38750,
      image: "/images/patek-calatrava.jpg",
      category: "dress",
      featured: false,
      inStock: true,
      rating: 4.9,
      reviews: 67
    }
  ];

  const filters = [
    { id: 'all', name: 'All Watches', count: products.length },
    { id: 'luxury', name: 'Luxury', count: products.filter(p => p.category === 'luxury').length },
    { id: 'sport', name: 'Sport', count: products.filter(p => p.category === 'sport').length },
    { id: 'dress', name: 'Dress', count: products.filter(p => p.category === 'dress').length },
    { id: 'featured', name: 'Featured', count: products.filter(p => p.featured).length }
  ];

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(price);
  };

  const filteredProducts = products.filter(product => 
    activeFilter === 'all' || product.category === activeFilter || (activeFilter === 'featured' && product.featured)
  );

  const ProductCard = ({ product }: { product: Product }) => (
    <div 
      className="group cursor-pointer transition-all duration-300 hover:transform hover:scale-105"
      style={{
        backgroundColor: '#FFFFFF',
        border: 'none',
        textAlign: 'left',
        transition: 'box-shadow 0.3s ease'
      }}
    >
      {/* Product Image */}
      <div className="relative aspect-square bg-gray-50 rounded-lg overflow-hidden mb-4">
        {/* Placeholder for product image */}
        <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
          <div className="w-32 h-32 bg-gradient-to-br from-gray-800 to-black rounded-full shadow-xl flex items-center justify-center">
            <div className="w-16 h-16 bg-white rounded-full shadow-inner"></div>
          </div>
        </div>
        
        {/* Stock Status Badge */}
        {!product.inStock && (
          <div className="absolute top-3 left-3 bg-red-600 text-white px-2 py-1 rounded text-xs font-semibold">
            Out of Stock
          </div>
        )}
        
        {/* Featured Badge */}
        {product.featured && (
          <div className="absolute top-3 right-3 bg-black text-white px-2 py-1 rounded text-xs font-semibold">
            Featured
          </div>
        )}

        {/* Quick View Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button
            style={{
              backgroundColor: '#FFFFFF',
              color: '#000000',
              border: '1px solid #FFFFFF',
              borderRadius: '4px',
              padding: '8px 16px',
              fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
              fontWeight: '600',
              fontSize: '14px'
            }}
          >
            Quick View
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="space-y-2">
        {/* Brand */}
        <p 
          style={{
            fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
            fontSize: '11px',
            fontWeight: '600',
            color: '#888888',
            textTransform: 'uppercase',
            letterSpacing: '1px'
          }}
        >
          {product.brand}
        </p>

        {/* Product Name */}
        <h3 
          style={{
            color: '#212121',
            fontWeight: '600',
            fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
            fontSize: '16px',
            lineHeight: '1.4'
          }}
          className="group-hover:text-gray-800 transition-colors duration-200"
        >
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center space-x-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span 
            style={{
              fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
              fontSize: '12px',
              color: '#5F5F5F'
            }}
          >
            ({product.reviews})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center space-x-2">
          <p 
            style={{
              color: '#212121',
              fontWeight: '700',
              fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
              fontSize: '18px'
            }}
          >
            {formatPrice(product.price)}
          </p>
          {product.originalPrice && (
            <p 
              style={{
                color: '#888888',
                fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
                fontSize: '14px',
                textDecoration: 'line-through'
              }}
            >
              {formatPrice(product.originalPrice)}
            </p>
          )}
        </div>

        {/* Add to Cart Button */}
        <button
          disabled={!product.inStock}
          style={{
            backgroundColor: product.inStock ? '#000000' : '#EAEAEA',
            color: product.inStock ? '#FFFFFF' : '#888888',
            border: `1px solid ${product.inStock ? '#000000' : '#EAEAEA'}`,
            borderRadius: '4px',
            padding: '10px 20px',
            fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
            fontWeight: '600',
            fontSize: '14px',
            width: '100%',
            cursor: product.inStock ? 'pointer' : 'not-allowed',
            opacity: product.inStock ? '1' : '0.7',
            transition: 'all 0.3s ease'
          }}
          className={product.inStock ? 'hover:bg-gray-800' : ''}
        >
          {product.inStock ? 'Add to Cart' : 'Out of Stock'}
        </button>
      </div>
    </div>
  );

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <p 
            style={{
              fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
              fontSize: '12px',
              fontWeight: '700',
              color: '#888888',
              letterSpacing: '1.5px',
              textTransform: 'uppercase'
            }}
            className="mb-4"
          >
            Curated Collection
          </p>
          
          <h2 
            style={{
              fontFamily: "'Lora', 'Georgia', serif",
              fontSize: '48px',
              fontWeight: '400',
              color: '#212121',
              lineHeight: '1.2'
            }}
            className="mb-6"
          >
            Premium Timepieces
          </h2>
          
          <p 
            style={{
              fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
              fontSize: '16px',
              fontWeight: '400',
              color: '#5F5F5F',
              lineHeight: '1.6'
            }}
            className="max-w-2xl mx-auto"
          >
            Discover our carefully curated selection of luxury watches from the world's most prestigious manufacturers. 
            Each timepiece represents the pinnacle of horological excellence.
          </p>
        </div>

        {/* Filters and Sort */}
        <div className="flex flex-col lg:flex-row justify-between items-center mb-12 gap-6">
          
          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                style={{
                  backgroundColor: activeFilter === filter.id ? '#000000' : 'transparent',
                  color: activeFilter === filter.id ? '#FFFFFF' : '#212121',
                  border: '1px solid #E0E0E0',
                  borderRadius: '4px',
                  padding: '8px 16px',
                  fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
                  fontWeight: '500',
                  fontSize: '14px',
                  transition: 'all 0.3s ease'
                }}
                className={`${activeFilter !== filter.id ? 'hover:bg-gray-50' : ''}`}
              >
                {filter.name} ({filter.count})
              </button>
            ))}
          </div>

          {/* Sort */}
          <div className="flex items-center space-x-4">
            <span 
              style={{
                fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
                fontSize: '14px',
                fontWeight: '500',
                color: '#5F5F5F'
              }}
            >
              Sort by:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                border: '1px solid #E0E0E0',
                borderRadius: '4px',
                padding: '8px 12px',
                fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
                fontSize: '14px',
                color: '#212121',
                backgroundColor: '#FFFFFF'
              }}
              className="focus:outline-none focus:ring-2 focus:ring-gray-500"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="brand">Brand A-Z</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-16">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center">
          <button
            style={{
              backgroundColor: 'transparent',
              color: '#212121',
              border: '1px solid #212121',
              borderRadius: '4px',
              padding: '12px 32px',
              fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
              fontWeight: '600',
              fontSize: '16px',
              transition: 'all 0.3s ease'
            }}
            className="hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
          >
            View More Watches
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductFeedSection;