'use client';

import { useState, memo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import ProductCard from './ProductCard';

interface RelatedProduct {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  images: string[];
  slug: string;
  rating?: number;
  reviewCount?: number;
  isNew?: boolean;
  isOnSale?: boolean;
  categories?: string[];
  description?: string;
}

interface RelatedProductsProps {
  currentProductId: string;
  relatedProducts: RelatedProduct[];
  recentlyViewed?: RelatedProduct[];
  similarProducts?: RelatedProduct[];
  crossSellProducts?: RelatedProduct[];
  className?: string;
}

const RelatedProducts = memo(function RelatedProducts({
  currentProductId,
  relatedProducts,
  recentlyViewed = [],
  similarProducts = [],
  crossSellProducts = [],
  className = ''
}: RelatedProductsProps) {
  const [activeSection, setActiveSection] = useState<'related' | 'similar' | 'recently-viewed' | 'cross-sell'>('related');
  const [quickViewProduct, setQuickViewProduct] = useState<RelatedProduct | null>(null);

  // Get current section products
  const getCurrentProducts = () => {
    switch (activeSection) {
      case 'similar':
        return similarProducts;
      case 'recently-viewed':
        return recentlyViewed.filter(p => p.id !== currentProductId);
      case 'cross-sell':
        return crossSellProducts;
      case 'related':
      default:
        return relatedProducts;
    }
  };

  const currentProducts = getCurrentProducts();

  // Format price
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  // Handle quick view
  const handleQuickView = (productId: string) => {
    const product = currentProducts.find(p => p.id === productId);
    if (product) {
      setQuickViewProduct(product);
    }
  };

  // Render stars (kept for quick view modal)
  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, index) => {
          const starValue = index + 1;
          const isFullStar = rating >= starValue;
          const isHalfStar = rating >= starValue - 0.5 && rating < starValue;

          return (
            <div key={index} className="relative">
              <svg
                className="w-3 h-3 text-gray-300"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              {(isFullStar || isHalfStar) && (
                <svg
                  className="w-3 h-3 absolute top-0 left-0 text-yellow-400"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  style={{
                    clipPath: isHalfStar ? 'inset(0 50% 0 0)' : 'none'
                  }}
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  // Quick view modal
  const QuickViewModal = () => {
    if (!quickViewProduct) return null;

    return (
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div className="flex min-h-screen items-center justify-center p-4">
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
            onClick={() => setQuickViewProduct(null)}
          />
          <div className="relative bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Close Button */}
            <button
              onClick={() => setQuickViewProduct(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-md hover:bg-gray-50"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Product Image */}
              <div className="relative aspect-square bg-gray-100">
                <Image
                  src={quickViewProduct.images[0]}
                  alt={quickViewProduct.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Product Details */}
              <div className="p-6">
                <div className="mb-4">
                  <p className="text-sm text-gray-500 mb-1">{quickViewProduct.brand}</p>
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">
                    {quickViewProduct.name}
                  </h2>
                  
                  {quickViewProduct.rating && (
                    <div className="flex items-center gap-2 mb-3">
                      {renderStars(quickViewProduct.rating)}
                      {quickViewProduct.reviewCount && (
                        <span className="text-sm text-gray-500">
                          ({quickViewProduct.reviewCount} reviews)
                        </span>
                      )}
                    </div>
                  )}

                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl font-bold text-gray-900">
                      {formatPrice(quickViewProduct.price)}
                    </span>
                    {quickViewProduct.originalPrice && quickViewProduct.originalPrice > quickViewProduct.price && (
                      <span className="text-lg text-gray-500 line-through">
                        {formatPrice(quickViewProduct.originalPrice)}
                      </span>
                    )}
                  </div>
                </div>

                {quickViewProduct.description && (
                  <div className="mb-6">
                    <p className="text-gray-700 text-sm leading-relaxed">
                      {quickViewProduct.description}
                    </p>
                  </div>
                )}

                <div className="space-y-3">
                  <Link
                    href={`/products/${quickViewProduct.slug}`}
                    className="block w-full bg-gray-900 text-white text-center py-3 rounded-md hover:bg-gray-800 transition-colors"
                  >
                    View Full Details
                  </Link>
                  <button className="w-full border border-gray-300 text-gray-700 py-3 rounded-md hover:bg-gray-50 transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className={`w-full ${className}`} data-testid="related-products">
      {/* Section Navigation */}
      <div className="mb-8">
        <div className="flex flex-wrap gap-4 border-b border-gray-200">
          {relatedProducts.length > 0 && (
            <button
              onClick={() => setActiveSection('related')}
              className={`pb-3 px-1 text-sm font-medium border-b-2 transition-colors ${
                activeSection === 'related'
                  ? 'border-gray-900 text-gray-900'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Related Products ({relatedProducts.length})
            </button>
          )}
          {similarProducts.length > 0 && (
            <button
              onClick={() => setActiveSection('similar')}
              className={`pb-3 px-1 text-sm font-medium border-b-2 transition-colors ${
                activeSection === 'similar'
                  ? 'border-gray-900 text-gray-900'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Similar Items ({similarProducts.length})
            </button>
          )}
          {recentlyViewed.filter(p => p.id !== currentProductId).length > 0 && (
            <button
              onClick={() => setActiveSection('recently-viewed')}
              className={`pb-3 px-1 text-sm font-medium border-b-2 transition-colors ${
                activeSection === 'recently-viewed'
                  ? 'border-gray-900 text-gray-900'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Recently Viewed ({recentlyViewed.filter(p => p.id !== currentProductId).length})
            </button>
          )}
          {crossSellProducts.length > 0 && (
            <button
              onClick={() => setActiveSection('cross-sell')}
              className={`pb-3 px-1 text-sm font-medium border-b-2 transition-colors ${
                activeSection === 'cross-sell'
                  ? 'border-gray-900 text-gray-900'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              You May Also Like ({crossSellProducts.length})
            </button>
          )}
        </div>
      </div>

      {/* Products Grid */}
      {currentProducts.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {currentProducts.slice(0, 8).map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              brand={product.brand}
              price={product.price}
              originalPrice={product.originalPrice}
              images={product.images}
              slug={product.slug}
              rating={product.rating}
              reviewCount={product.reviewCount}
              isNew={product.isNew}
              isBestSeller={product.isOnSale}
              discount={product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : undefined}
              onQuickView={handleQuickView}
              onAddToWishlist={(productId) => console.log('Add to wishlist:', productId)}
              onQuickAdd={(productId) => console.log('Quick add:', productId)}
              showQuickActions={true}
              className="h-full"
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No products found
          </h3>
          <p className="text-gray-600">
            {activeSection === 'recently-viewed' 
              ? 'You haven\'t viewed any other products yet.'
              : 'Check back later for product recommendations.'}
          </p>
        </div>
      )}

      {/* View More Link */}
      {currentProducts.length > 8 && (
        <div className="text-center mt-8">
          <Link
            href="/products"
            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
          >
            View More Products
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      )}

      {/* Quick View Modal */}
      <QuickViewModal />
    </div>
  );
});

export default RelatedProducts;