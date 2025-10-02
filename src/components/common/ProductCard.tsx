'use client';

import { useState, memo } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface ProductCardProps {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  images: string[];
  slug: string;
  rating?: number;
  reviewCount?: number;
  inStock?: boolean;
  stockQuantity?: number;
  isNew?: boolean;
  isBestSeller?: boolean;
  variants?: {
    color?: { name: string; value: string; image?: string }[];
    size?: string[];
  };
  tags?: string[];
  discount?: number;
  shippingInfo?: string;
  onQuickAdd?: (productId: string) => void;
  onAddToWishlist?: (productId: string) => void;
  onQuickView?: (productId: string) => void;
  isInWishlist?: boolean;
  className?: string;
  layout?: 'grid' | 'list';
  showVariants?: boolean;
  showQuickActions?: boolean;
}

const ProductCard = memo(function ProductCard({
  id,
  name,
  brand,
  price,
  originalPrice,
  images,
  slug,
  rating,
  reviewCount = 0,
  inStock = true,
  stockQuantity,
  isNew = false,
  isBestSeller = false,
  variants,
  tags = [],
  discount,
  shippingInfo,
  onQuickAdd,
  onAddToWishlist,
  onQuickView,
  isInWishlist = false,
  className = '',
  layout = 'grid',
  showVariants = true,
  showQuickActions = true
}: ProductCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  const [isHovered, setIsHovered] = useState(false);

  // Format price
  const formatPrice = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Calculate savings
  const savings = originalPrice && originalPrice > price ? originalPrice - price : 0;
  const savingsPercentage = originalPrice && originalPrice > price
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0;

  // Low stock warning
  const isLowStock = stockQuantity !== undefined && stockQuantity <= 5 && inStock;

  // Render stars
  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, index) => {
          const starValue = index + 1;
          const isFullStar = rating >= starValue;
          const isHalfStar = rating >= starValue - 0.5 && rating < starValue;

          return (
            <div key={index} className="relative">
              <svg className="w-3 h-3 text-gray-300" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              {(isFullStar || isHalfStar) && (
                <svg
                  className="w-3 h-3 absolute top-0 left-0 text-yellow-400"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  style={{ clipPath: isHalfStar ? 'inset(0 50% 0 0)' : 'none' }}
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

  const cardClasses = layout === 'list'
    ? 'flex gap-4 p-4 bg-white rounded-lg border border-gray-200 hover:shadow-lg transition-all duration-300'
    : 'bg-white rounded-lg border border-gray-200 hover:shadow-lg transition-all duration-300 group';

  const imageContainerClasses = layout === 'list'
    ? 'w-32 h-32 flex-shrink-0'
    : 'aspect-square w-full';

  return (
    <div
      className={`${cardClasses} ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-testid="product-card"
    >
      {/* Product Image */}
      <div className={`${imageContainerClasses} relative bg-gray-50 rounded-lg overflow-hidden`}>
        {/* Badges */}
        <div className="absolute top-2 left-2 z-10 flex flex-col gap-1">
          {isNew && (
            <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full font-medium">
              New
            </span>
          )}
          {isBestSeller && (
            <span className="bg-orange-600 text-white text-xs px-2 py-1 rounded-full font-medium">
              Best Seller
            </span>
          )}
          {discount && (
            <span className="bg-red-600 text-white text-xs px-2 py-1 rounded-full font-medium">
              -{discount}%
            </span>
          )}
          {!inStock && (
            <span className="bg-gray-600 text-white text-xs px-2 py-1 rounded-full font-medium">
              Out of Stock
            </span>
          )}
        </div>

        {/* Quick Actions */}
        {showQuickActions && layout === 'grid' && (
          <div className={`absolute top-2 right-2 z-10 flex flex-col gap-2 transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}>
            <button
              onClick={() => onAddToWishlist?.(id)}
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                isInWishlist
                  ? 'bg-red-100 text-red-600 hover:bg-red-200'
                  : 'bg-white/80 text-gray-600 hover:bg-white hover:text-red-600'
              }`}
              title={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <svg className={`w-4 h-4 ${isInWishlist ? 'fill-current' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>

            <button
              onClick={() => onQuickView?.(id)}
              className="w-8 h-8 bg-white/80 hover:bg-white text-gray-600 hover:text-gray-900 rounded-full flex items-center justify-center transition-colors"
              title="Quick view"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </button>
          </div>
        )}

        {/* Image Loading Skeleton */}
        {!isImageLoaded && (
          <div className="absolute inset-0 bg-gray-200 animate-pulse">
            <div className="w-full h-full bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 bg-[length:200%_100%] animate-shimmer"></div>
          </div>
        )}

        {/* Product Image */}
        <Link href={`/products/${slug}`} className="block w-full h-full">
          <Image
            src={images[currentImageIndex] || images[0]}
            alt={name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes={layout === 'list' ? '128px' : '(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw'}
            onLoad={() => setIsImageLoaded(true)}
            priority={false}
          />
        </Link>

        {/* Image Indicator Dots */}
        {layout === 'grid' && images.length > 1 && (
          <div className={`absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1 transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}>
            {images.slice(0, 4).map((_, index) => (
              <button
                key={index}
                onClick={(e) => {
                  e.preventDefault();
                  setCurrentImageIndex(index);
                }}
                className={`w-2 h-2 rounded-full transition-colors ${
                  currentImageIndex === index ? 'bg-white' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        )}

        {/* Quick Add Button */}
        {showQuickActions && layout === 'grid' && inStock && (
          <div className={`absolute bottom-2 left-2 right-2 transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}>
            <button
              onClick={() => onQuickAdd?.(id)}
              className="w-full py-2 bg-gray-900 hover:bg-gray-800 text-white text-sm font-medium rounded-md transition-colors"
            >
              Quick Add
            </button>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className={`${layout === 'list' ? 'flex-1' : 'p-4'}`}>
        {/* Brand */}
        <p className="text-xs text-gray-500 uppercase tracking-wide font-medium mb-1">
          {brand}
        </p>

        {/* Product Name */}
        <Link href={`/products/${slug}`} className="block">
          <h3 className={`font-medium text-gray-900 hover:text-gray-700 transition-colors line-clamp-2 ${
            layout === 'list' ? 'text-base' : 'text-sm'
          }`}>
            {name}
          </h3>
        </Link>

        {/* Tags */}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {tags.slice(0, 2).map((tag, index) => (
              <span
                key={index}
                className="text-xs text-gray-600 bg-gray-100 px-2 py-0.5 rounded"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Rating and Reviews */}
        {rating && rating > 0 && (
          <div className="flex items-center gap-1 mt-2">
            {renderStars(rating)}
            <span className="text-xs text-gray-500">
              ({reviewCount})
            </span>
          </div>
        )}

        {/* Color Variants */}
        {showVariants && variants?.color && variants.color.length > 0 && (
          <div className="flex gap-1 mt-2">
            {variants.color.slice(0, 4).map((color, index) => (
              <button
                key={index}
                onClick={() => setSelectedVariants(prev => ({ ...prev, color: color.value }))}
                className={`w-4 h-4 rounded-full border-2 transition-all ${
                  selectedVariants.color === color.value
                    ? 'border-gray-900 scale-110'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
                style={{ backgroundColor: color.value }}
                title={color.name}
              />
            ))}
            {variants.color.length > 4 && (
              <span className="text-xs text-gray-500 self-center">
                +{variants.color.length - 4}
              </span>
            )}
          </div>
        )}

        {/* Pricing */}
        <div className="mt-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`font-bold text-gray-900 ${
              layout === 'list' ? 'text-lg' : 'text-base'
            }`}>
              {formatPrice(price)}
            </span>
            {originalPrice && originalPrice > price && (
              <span className="text-sm text-gray-500 line-through">
                {formatPrice(originalPrice)}
              </span>
            )}
          </div>

          {savings > 0 && (
            <p className="text-xs text-red-600 font-medium">
              Save {formatPrice(savings)} ({savingsPercentage}% off)
            </p>
          )}
        </div>

        {/* Stock and Shipping Info */}
        <div className="mt-2 space-y-1">
          {isLowStock && (
            <p className="text-xs text-orange-600 font-medium">
              Only {stockQuantity} left!
            </p>
          )}

          {shippingInfo && (
            <p className="text-xs text-green-600 flex items-center gap-1">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l2.414 2.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
              </svg>
              {shippingInfo}
            </p>
          )}
        </div>

        {/* Quick Actions for List Layout */}
        {layout === 'list' && showQuickActions && (
          <div className="flex items-center gap-2 mt-4">
            {inStock && (
              <button
                onClick={() => onQuickAdd?.(id)}
                className="flex-1 py-2 bg-gray-900 hover:bg-gray-800 text-white text-sm font-medium rounded-md transition-colors"
              >
                Add to Cart
              </button>
            )}
            <button
              onClick={() => onAddToWishlist?.(id)}
              className={`p-2 rounded-md border transition-colors ${
                isInWishlist
                  ? 'border-red-200 bg-red-50 text-red-600 hover:bg-red-100'
                  : 'border-gray-300 text-gray-600 hover:border-gray-400'
              }`}
              title={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <svg className={`w-4 h-4 ${isInWishlist ? 'fill-current' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
});

export default ProductCard;