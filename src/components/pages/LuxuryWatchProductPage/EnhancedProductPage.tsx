'use client';

import { useState, useRef } from 'react';
import EnhancedProductGallery from '../../common/EnhancedProductGallery';
import EnhancedBuyBox from '../../common/EnhancedBuyBox';
import ProductInfoTabs from '../../common/ProductInfoTabs';
import ReviewsSystem from '../../common/ReviewsSystem';
import FAQSection from '../../common/FAQSection';
import RelatedProducts from '../../common/RelatedProducts';

interface ProductImage {
  url: string;
  alt: string;
  type?: 'image' | 'video';
}

interface WatchSpecifications {
  movement: string;
  caseMaterial: string;
  caseSize: string;
  dialColor: string;
  braceletMaterial: string;
  waterResistance: string;
  functions: string[];
  warranty: string;
}

interface BrandStory {
  founded: string;
  heritage: string;
  philosophy: string;
  achievements: string[];
}

interface FAQ {
  question: string;
  answer: string;
}

interface RelatedProduct {
  id: string;
  name: string;
  brand: string;
  price: number;
  image: string;
  rating: number;
}

interface Reviews {
  averageRating: number;
  totalReviews: number;
  distribution: Record<string, number>;
}

interface EnhancedLuxuryWatchProductPageProps {
  watchName: string;
  brand: string;
  price: number;
  originalPrice?: number;
  images: ProductImage[];
  inStock: boolean;
  stockQuantity?: number;
  description: string;
  specifications: WatchSpecifications;
  brandStory: BrandStory;
  faqs: FAQ[];
  relatedProducts: RelatedProduct[];
  reviews?: Reviews;
}

export default function EnhancedLuxuryWatchProductPage({
  watchName,
  brand,
  price,
  originalPrice,
  images,
  inStock,
  stockQuantity,
  description,
  specifications,
  brandStory,
  faqs,
  relatedProducts,
  reviews
}: EnhancedLuxuryWatchProductPageProps) {
  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Product Hero Section with Enhanced Responsive Design */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        {/* Main Product Container - Two Column Layout matching target design */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 mb-8 sm:mb-12 lg:mb-16 items-start">

          {/* Image Gallery Column - Left side */}
          <div className="order-1 lg:order-1">
            <EnhancedProductGallery
              images={images.map(img => ({
                url: img.url,
                alt: img.alt,
                type: img.type || 'image'
              }))}
              productName={watchName}
            />
          </div>

          {/* Product Information Column - Right side */}
          <div className="order-2 lg:order-2 w-full">
            <div className="lg:pl-8">
              <EnhancedBuyBox
                productId="luxury-watch-1"
                productName={watchName}
                brand={brand}
                price={price}
                originalPrice={originalPrice}
                inStock={inStock}
                stockQuantity={stockQuantity}
                keyPromo="Authentic timepiece with 5-year international warranty"
                showPaymentOptions={true}
                onAddToCart={(data) => console.log('Add to cart:', data)}
                onBuyNow={(data) => console.log('Buy now:', data)}
                onAddToWishlist={(productId: string) => console.log('Add to wishlist:', productId)}
              />
            </div>
          </div>
        </div>

        {/* Product Information Tabs */}
        <div className="mb-6 sm:mb-8 lg:mb-12">
          <ProductInfoTabs
            description={description}
            specifications={{
              'Movement': specifications.movement,
              'Case Material': specifications.caseMaterial,
              'Case Size': specifications.caseSize,
              'Dial Color': specifications.dialColor,
              'Bracelet Material': specifications.braceletMaterial,
              'Water Resistance': specifications.waterResistance,
              'Functions': specifications.functions.join(', '),
              'Warranty': specifications.warranty
            }}
            careInstructions={[
              'Store in a cool, dry place away from direct sunlight',
              'Clean with a soft, lint-free cloth',
              'Avoid contact with chemicals and perfumes',
              'Have your watch serviced regularly by authorized dealers',
              'Do not attempt to open the case yourself'
            ]}
            shippingOptions={[
              {
                name: 'Standard Shipping',
                price: 0,
                estimatedDays: '5-7 business days',
                description: 'Free shipping on orders over $500'
              },
              {
                name: 'Express Shipping',
                price: 25,
                estimatedDays: '2-3 business days',
                description: 'Expedited delivery with tracking'
              },
              {
                name: 'Overnight Shipping',
                price: 50,
                estimatedDays: '1 business day',
                description: 'Next day delivery before 12 PM'
              }
            ]}
            returnPolicy={{
              period: 30,
              conditions: [
                'Item must be in original condition',
                'Original packaging and documentation required',
                'Watch must not show signs of wear or damage',
                'Return shipping costs may apply'
              ],
              process: ['Contact our customer service team to initiate a return', 'We\'ll provide a prepaid return label for your convenience']
            }}
            sizeExchanges={{
              available: true,
              timeLimit: 14,
              process: [
                'Size exchanges available within 14 days',
                'Watch must be unworn and in original condition',
                'One free size exchange per purchase',
                'Additional exchanges subject to availability'
              ]
            }}
          />
        </div>

        {/* Reviews System */}
        <div id="reviews-section" className="mb-6 sm:mb-8 lg:mb-12">
          <ReviewsSystem
            productId="luxury-watch-1"
            reviews={[
              {
                id: '1',
                userId: 'user1',
                userName: 'John D.',
                rating: 5,
                title: 'Exceptional timepiece',
                content: 'This watch exceeded my expectations in every way. The craftsmanship is outstanding and it keeps perfect time.',
                date: '2024-01-15',
                verified: true,
                helpful: 12,
                notHelpful: 1
              },
              {
                id: '2',
                userId: 'user2',
                userName: 'Sarah M.',
                rating: 4,
                title: 'Beautiful watch, worth the investment',
                content: 'Gorgeous design and excellent build quality. The only minor issue is the bracelet adjustment, but overall very satisfied.',
                date: '2024-01-10',
                verified: true,
                helpful: 8,
                notHelpful: 0
              }
            ]}
            summary={{
              averageRating: reviews?.averageRating || 4.5,
              totalReviews: reviews?.totalReviews || 2,
              distribution: {
                5: Math.floor((reviews?.totalReviews || 2) * 0.6),
                4: Math.floor((reviews?.totalReviews || 2) * 0.3),
                3: Math.floor((reviews?.totalReviews || 2) * 0.1),
                2: 0,
                1: 0
              }
            }}
            onSubmitReview={(review) => console.log('Submit review:', review)}
            onHelpfulVote={(reviewId, helpful) => console.log('Helpful vote:', reviewId, helpful)}
            isAuthenticated={false}
            userHasPurchased={false}
          />
        </div>

        {/* Brand Story Section */}
        <div className="mb-8 sm:mb-12 lg:mb-16">
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 sm:p-8 lg:p-10">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6 sm:mb-8 text-center lg:text-left">
              About {brand}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3">Heritage</h3>
                  <p className="text-base text-gray-700 leading-relaxed">{brandStory.heritage}</p>
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3">Philosophy</h3>
                  <p className="text-base text-gray-700 leading-relaxed">{brandStory.philosophy}</p>
                </div>
              </div>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3">Founded</h3>
                  <p className="text-base text-gray-700 font-medium">{brandStory.founded}</p>
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3">Key Achievements</h3>
                  <ul className="text-base text-gray-700 space-y-2">
                    {brandStory.achievements.map((achievement, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="flex-shrink-0 w-2 h-2 bg-yellow-500 rounded-full mt-2"></span>
                        <span className="leading-relaxed">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mb-6 sm:mb-8 lg:mb-12">
          <FAQSection
            faqs={faqs.map((faq, index) => ({
              id: index.toString(),
              category: 'General',
              question: faq.question,
              answer: faq.answer,
              popular: index < 3
            }))}
            categories={['All', 'General', 'Shipping', 'Warranty', 'Care']}
          />
        </div>

        {/* Related Products */}
        <div className="mb-6 sm:mb-8 lg:mb-12">
          <RelatedProducts
            currentProductId="luxury-watch-1"
            relatedProducts={relatedProducts.map(product => ({
              id: product.id,
              name: product.name,
              brand: product.brand,
              price: product.price,
              images: [product.image],
              slug: `products/${product.id}`,
              rating: product.rating,
              reviewCount: 10
            }))}
          />
        </div>
      </div>
    </div>
  );
}