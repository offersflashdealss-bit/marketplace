'use client';

import { useState } from 'react';

interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  productCount: number;
  averagePrice: number;
  topBrands: string[];
  featured: boolean;
}

const BestSellingCategorySection = () => {
  const [activeCategory, setActiveCategory] = useState('luxury');

  const categories: Category[] = [
    {
      id: 'luxury',
      name: 'Luxury Collection',
      description: 'Prestigious timepieces from the world\'s most renowned manufacturers, featuring exceptional craftsmanship and timeless design.',
      image: '/images/category-luxury.jpg',
      productCount: 127,
      averagePrice: 75000,
      topBrands: ['Patek Philippe', 'Audemars Piguet', 'Vacheron Constantin'],
      featured: true
    },
    {
      id: 'sport',
      name: 'Sport Watches',
      description: 'Professional sports watches designed for active lifestyles, combining durability with precision timing capabilities.',
      image: '/images/category-sport.jpg',
      productCount: 89,
      averagePrice: 12500,
      topBrands: ['Rolex', 'Omega', 'Tudor'],
      featured: true
    },
    {
      id: 'dress',
      name: 'Dress Watches',
      description: 'Elegant dress watches perfect for formal occasions, featuring refined designs and precious metal construction.',
      image: '/images/category-dress.jpg',
      productCount: 156,
      averagePrice: 28000,
      topBrands: ['Cartier', 'Jaeger-LeCoultre', 'Breguet'],
      featured: true
    },
    {
      id: 'vintage',
      name: 'Vintage Timepieces',
      description: 'Carefully curated vintage watches with historical significance and investment potential from past decades.',
      image: '/images/category-vintage.jpg',
      productCount: 43,
      averagePrice: 45000,
      topBrands: ['Rolex', 'Heuer', 'Universal Genève'],
      featured: false
    }
  ];

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(price);
  };

  const CategoryCard = ({ category, isActive }: { category: Category; isActive: boolean }) => (
    <div 
      className={`cursor-pointer transition-all duration-300 ${
        isActive ? 'transform scale-105' : 'hover:transform hover:scale-102'
      }`}
      onClick={() => setActiveCategory(category.id)}
    >
      <div 
        style={{
          backgroundColor: '#FFFFFF',
          border: isActive ? '2px solid #000000' : '1px solid #E0E0E0',
          borderRadius: '8px',
          overflow: 'hidden',
          transition: 'all 0.3s ease'
        }}
        className={`${isActive ? 'shadow-2xl' : 'shadow-lg hover:shadow-xl'}`}
      >
        {/* Category Image */}
        <div className="relative h-64 bg-gray-50 overflow-hidden">
          {/* Placeholder for category image */}
          <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
            <div className="text-center space-y-4">
              <div className="w-24 h-24 bg-gradient-to-br from-gray-800 to-black rounded-full shadow-xl mx-auto flex items-center justify-center">
                <div className="w-12 h-12 bg-white rounded-full shadow-inner"></div>
              </div>
              <p 
                style={{
                  fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
                  fontSize: '12px',
                  fontWeight: '600',
                  color: '#888888',
                  textTransform: 'uppercase',
                  letterSpacing: '1px'
                }}
              >
                {category.name}
              </p>
            </div>
          </div>
          
          {/* Featured Badge */}
          {category.featured && (
            <div className="absolute top-4 right-4 bg-black text-white px-3 py-1 rounded text-xs font-semibold">
              Best Seller
            </div>
          )}
          
          {/* Product Count Badge */}
          <div className="absolute bottom-4 left-4 bg-white bg-opacity-90 backdrop-blur px-3 py-1 rounded text-xs font-semibold">
            {category.productCount} Watches
          </div>
        </div>

        {/* Category Info */}
        <div className="p-6 space-y-4">
          {/* Category Name */}
          <h3 
            style={{
              fontFamily: "'Lora', 'Georgia', serif",
              fontSize: '24px',
              fontWeight: '400',
              color: '#212121',
              lineHeight: '1.3'
            }}
          >
            {category.name}
          </h3>

          {/* Description */}
          <p 
            style={{
              fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
              fontSize: '14px',
              fontWeight: '400',
              color: '#5F5F5F',
              lineHeight: '1.6'
            }}
          >
            {category.description}
          </p>

          {/* Average Price */}
          <div className="flex items-center justify-between">
            <span 
              style={{
                fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
                fontSize: '12px',
                fontWeight: '500',
                color: '#888888'
              }}
            >
              Average Price:
            </span>
            <span 
              style={{
                fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
                fontSize: '18px',
                fontWeight: '700',
                color: '#212121'
              }}
            >
              {formatPrice(category.averagePrice)}
            </span>
          </div>

          {/* Top Brands */}
          <div>
            <p 
              style={{
                fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
                fontSize: '12px',
                fontWeight: '500',
                color: '#888888',
                marginBottom: '8px'
              }}
            >
              Featured Brands:
            </p>
            <div className="flex flex-wrap gap-1">
              {category.topBrands.map((brand, index) => (
                <span
                  key={brand}
                  style={{
                    fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
                    fontSize: '11px',
                    fontWeight: '600',
                    color: '#212121',
                    backgroundColor: '#F9F9F9',
                    padding: '4px 8px',
                    borderRadius: '4px'
                  }}
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <button
            style={{
              backgroundColor: isActive ? '#000000' : 'transparent',
              color: isActive ? '#FFFFFF' : '#212121',
              border: '1px solid #000000',
              borderRadius: '4px',
              padding: '12px 20px',
              fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
              fontWeight: '600',
              fontSize: '14px',
              width: '100%',
              transition: 'all 0.3s ease'
            }}
            className={!isActive ? 'hover:bg-gray-100' : ''}
          >
            {isActive ? 'View Collection' : 'Explore Category'}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <section className="py-20 bg-gray-50">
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
            Shop By Category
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
            Best Selling Categories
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
            Explore our most popular watch categories, each representing the pinnacle of horological excellence 
            and craftsmanship from the world's most prestigious manufacturers.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {categories.map((category) => (
            <CategoryCard 
              key={category.id} 
              category={category} 
              isActive={activeCategory === category.id}
            />
          ))}
        </div>

        {/* Category Stats */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <h3 
                style={{
                  fontFamily: "'Lora', 'Georgia', serif",
                  fontSize: '32px',
                  fontWeight: '400',
                  color: '#212121',
                  lineHeight: '1.2'
                }}
              >
                415
              </h3>
              <p 
                style={{
                  fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
                  fontSize: '14px',
                  fontWeight: '500',
                  color: '#5F5F5F'
                }}
              >
                Total Timepieces
              </p>
            </div>
            
            <div>
              <h3 
                style={{
                  fontFamily: "'Lora', 'Georgia', serif",
                  fontSize: '32px',
                  fontWeight: '400',
                  color: '#212121',
                  lineHeight: '1.2'
                }}
              >
                25+
              </h3>
              <p 
                style={{
                  fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
                  fontSize: '14px',
                  fontWeight: '500',
                  color: '#5F5F5F'
                }}
              >
                Luxury Brands
              </p>
            </div>
            
            <div>
              <h3 
                style={{
                  fontFamily: "'Lora', 'Georgia', serif",
                  fontSize: '32px',
                  fontWeight: '400',
                  color: '#212121',
                  lineHeight: '1.2'
                }}
              >
                98%
              </h3>
              <p 
                style={{
                  fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
                  fontSize: '14px',
                  fontWeight: '500',
                  color: '#5F5F5F'
                }}
              >
                Customer Satisfaction
              </p>
            </div>
            
            <div>
              <h3 
                style={{
                  fontFamily: "'Lora', 'Georgia', serif",
                  fontSize: '32px',
                  fontWeight: '400',
                  color: '#212121',
                  lineHeight: '1.2'
                }}
              >
                24/7
              </h3>
              <p 
                style={{
                  fontFamily: "'Proxima Nova', 'Helvetica Neue', 'Arial', sans-serif",
                  fontSize: '14px',
                  fontWeight: '500',
                  color: '#5F5F5F'
                }}
              >
                Expert Support
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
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
            View All Categories
          </button>
        </div>
      </div>
    </section>
  );
};

export default BestSellingCategorySection;