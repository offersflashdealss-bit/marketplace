'use client';

import { useState, useRef, useEffect, memo } from 'react';
import Image from 'next/image';

interface ProductImage {
  url: string;
  alt: string;
  type?: 'image' | 'video' | '360' | 'lifestyle' | 'detail' | 'scale';
  webpUrl?: string;
  category?: 'main' | 'lifestyle' | 'detail' | 'scale' | '360';
  frame360Data?: string[]; // Array of 360 frame URLs
}

interface EnhancedProductGalleryProps {
  images: ProductImage[];
  productName: string;
  onImageChange?: (index: number) => void;
}

const EnhancedProductGallery = memo(function EnhancedProductGallery({
  images,
  productName,
  onImageChange
}: EnhancedProductGalleryProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });
  const [isZooming, setIsZooming] = useState(false);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const [isLoaded, setIsLoaded] = useState<boolean[]>(new Array(images.length).fill(false));
  const [is360Playing, setIs360Playing] = useState(false);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  const imageRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Minimum swipe distance (in px)
  const minSwipeDistance = 50;

  // Handle image selection
  const handleImageSelect = (index: number) => {
    setSelectedImageIndex(index);
    onImageChange?.(index);
  };

  // Handle zoom functionality
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageRef.current || !isZooming) return;
    const rect = imageRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPosition({ x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) });
  };

  const handleMouseEnter = () => {
    if (window.innerWidth >= 1024) { // Only enable zoom on desktop
      setIsZooming(true);
    }
  };

  const handleMouseLeave = () => {
    setIsZooming(false);
  };

  // Touch handlers for mobile swipe
  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(0); // Reset touchEnd
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe && selectedImageIndex < images.length - 1) {
      handleImageSelect(selectedImageIndex + 1);
    }
    if (isRightSwipe && selectedImageIndex > 0) {
      handleImageSelect(selectedImageIndex - 1);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' && selectedImageIndex > 0) {
        handleImageSelect(selectedImageIndex - 1);
      }
      if (e.key === 'ArrowRight' && selectedImageIndex < images.length - 1) {
        handleImageSelect(selectedImageIndex + 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImageIndex, images.length]);

  // Handle image load
  const handleImageLoad = (index: number) => {
    setIsLoaded(prev => {
      const newLoaded = [...prev];
      newLoaded[index] = true;
      return newLoaded;
    });
  };

  // Get optimized image source
  // Get optimized image source
  const getImageSrc = (image: ProductImage, index: number) => {
    // For 360 images, return current frame
    if (image.type === '360' && image.frame360Data) {
      return image.frame360Data[currentFrame] || image.url;
    }

    // Prefer WebP format if available and supported
    if (image.webpUrl && typeof window !== 'undefined') {
      const canvas = document.createElement('canvas');
      const supportsWebP = canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;
      return supportsWebP ? image.webpUrl : image.url;
    }
    return image.url;
  };

  // Filter images by category
  const getFilteredImages = () => {
    if (selectedCategory === 'all') return images;
    return images.filter(img => img.category === selectedCategory);
  };

  // Get unique categories
  const getCategories = () => {
    const categories = new Set(images.map(img => img.category || 'main').filter(Boolean));
    return ['all', ...Array.from(categories)];
  };

  // Handle 360 view
  const handle360Spin = (deltaX: number) => {
    const currentImage = images[selectedImageIndex];
    if (currentImage.type === '360' && currentImage.frame360Data) {
      const totalFrames = currentImage.frame360Data.length;
      const sensitivity = 0.5; // Adjust sensitivity
      const frameChange = Math.round(deltaX * sensitivity);
      const newFrame = (currentFrame + frameChange) % totalFrames;
      setCurrentFrame(newFrame < 0 ? totalFrames + newFrame : newFrame);
    }
  };

  const currentImage = images[selectedImageIndex];
  const filteredImages = getFilteredImages();
  const categories = getCategories();

  return (
    <div
      ref={containerRef}
      className="flex flex-col lg:flex-row gap-4"
      data-testid="enhanced-product-gallery"
    >
      {/* Thumbnail Navigation - Vertical for desktop, horizontal for mobile */}
      <div className="order-2 lg:order-1 flex lg:flex-col gap-2 lg:gap-3 overflow-x-auto lg:overflow-x-visible lg:w-20">
        {images.map((image, index) => (
          <button
            key={index}
            onClick={() => handleImageSelect(index)}
            className={`relative flex-shrink-0 w-16 h-16 lg:w-20 lg:h-20 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
              selectedImageIndex === index
                ? 'border-gray-900 ring-1 ring-gray-900'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <Image
              src={getImageSrc(image, index)}
              alt={`${productName} thumbnail ${index + 1}`}
              fill
              className="object-cover"
              sizes="80px"
              onLoad={() => handleImageLoad(index)}
            />
            {!isLoaded[index] && (
              <div className="absolute inset-0 bg-gray-100 animate-pulse" />
            )}
          </button>
        ))}
      </div>

      {/* Main Image Display */}
      <div className="order-1 lg:order-2 flex-1">
        <div
          ref={imageRef}
          className="aspect-square bg-gray-50 rounded-xl overflow-hidden relative group"
          style={{ cursor: isZooming ? 'zoom-out' : 'zoom-in' }}
          onMouseMove={handleMouseMove}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          role="img"
          aria-label={currentImage.alt}
          tabIndex={0}
        >
          {/* Loading Skeleton */}
          {!isLoaded[selectedImageIndex] && (
            <div className="absolute inset-0 bg-gray-200 animate-pulse rounded-xl">
              <div className="w-full h-full bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded-xl"></div>
            </div>
          )}

          {currentImage.type === 'video' ? (
            <video
              src={currentImage.url}
              className="w-full h-full object-cover"
              controls
              poster={currentImage.alt}
              aria-label={`Product video: ${currentImage.alt}`}
              onLoadedData={() => handleImageLoad(selectedImageIndex)}
            />
          ) : (
            <>
              <Image
                src={getImageSrc(currentImage, selectedImageIndex)}
                alt={currentImage.alt}
                fill
                className={`object-cover transition-all duration-500 rounded-xl ${
                  isZooming ? 'scale-200' : 'scale-100'
                }`}
                style={{
                  transformOrigin: isZooming ? `${zoomPosition.x}% ${zoomPosition.y}%` : 'center'
                }}
                priority={selectedImageIndex === 0}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px"
                quality={90}
                onLoad={() => handleImageLoad(selectedImageIndex)}
                onError={() => {
                  console.warn(`Failed to load image: ${currentImage.url}`);
                  handleImageLoad(selectedImageIndex);
                }}
              />
              
              {/* Zoom overlay for visual feedback */}
              {isZooming && (
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle 80px at ${zoomPosition.x}% ${zoomPosition.y}%, transparent 0%, transparent 50%, rgba(0,0,0,0.1) 100%)`
                  }}
                />
              )}
            </>
          )}

          {/* Navigation arrows for desktop */}
          <div className="hidden lg:block">
            {selectedImageIndex > 0 && (
              <button
                onClick={() => handleImageSelect(selectedImageIndex - 1)}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                aria-label="Previous image"
                type="button"
              >
                <svg className="w-5 h-5 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            )}
            
            {selectedImageIndex < images.length - 1 && (
              <button
                onClick={() => handleImageSelect(selectedImageIndex + 1)}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                aria-label="Next image"
                type="button"
              >
                <svg className="w-5 h-5 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            )}
          </div>

          {/* Image Counter */}
          <div className="absolute bottom-4 right-4 bg-black/80 text-white px-3 py-2 rounded-full text-sm font-medium shadow-lg backdrop-blur-sm z-10">
            {selectedImageIndex + 1} / {images.length}
          </div>

          {/* Swipe Indicator for Mobile */}
          {currentImage.type !== '360' && images.length > 1 && (
            <div className="lg:hidden absolute bottom-4 left-4 text-white/90 text-xs bg-black/70 px-3 py-2 rounded-full backdrop-blur-sm shadow-lg z-10 flex items-center gap-1">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
              </svg>
              Swipe
            </div>
          )}
        </div>
      </div>
    </div>
  );
});

export default EnhancedProductGallery;