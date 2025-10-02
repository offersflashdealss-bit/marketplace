import { Suspense } from 'react'
import dynamic from 'next/dynamic'
import LazySection from '@/components/ui/LazySection'
import { 
  mockCategories, 
  mockProducts, 
  mockHeroBanners, 
  mockTestimonials, 
  mockBlogPosts, 
  mockBrands,
  mockPromotions,
  trustIndicators 
} from '@/lib/mock-data'

// Dynamic imports for performance optimization
const HeroSection = dynamic(() => import('@/components/sections/HeroSection'), {
  loading: () => <div className="min-h-[80vh] bg-base-200 animate-pulse" />
})

const CategoryShowcase = dynamic(() => import('@/components/sections/CategoryShowcase'), {
  loading: () => <div className="h-96 bg-base-200 animate-pulse" />
})

const FeaturedProducts = dynamic(() => import('@/components/sections/FeaturedProducts'), {
  loading: () => <div className="h-96 bg-base-200 animate-pulse" />
})

const PromotionalSection = dynamic(() => import('@/components/sections/PromotionalSection'), {
  loading: () => <div className="h-64 bg-base-200 animate-pulse" />
})

const SocialProofSection = dynamic(() => import('@/components/sections/SocialProofSection'), {
  loading: () => <div className="h-64 bg-base-200 animate-pulse" />
})

const ContentSection = dynamic(() => import('@/components/sections/ContentSection'), {
  loading: () => <div className="h-64 bg-base-200 animate-pulse" />
})

const TrustIndicators = dynamic(() => import('@/components/sections/TrustIndicators'), {
  loading: () => <div className="h-32 bg-base-200 animate-pulse" />
})

export default function HomePage() {
  // Filter products by category for featured sections
  const bestSellerProducts = mockProducts.filter(p => p.isBestSeller)
  const newProducts = mockProducts.filter(p => p.isNew)
  const trendingProducts = mockProducts.filter(p => p.isTrending)
  const featuredBrands = mockBrands.filter(b => b.featured)

  return (
    <div className="min-h-screen">
      {/* 1. Hero Section - P0 Priority */}
      <Suspense fallback={<div className="min-h-[80vh] bg-base-200 animate-pulse" />}>
        <HeroSection banners={mockHeroBanners} />
      </Suspense>

      {/* 2. Trust Indicators - Immediate value propositions */}
      <Suspense fallback={<div className="h-32 bg-base-200 animate-pulse" />}>
        <TrustIndicators indicators={trustIndicators} />
      </Suspense>

      {/* 3. Category Showcase - P0 Priority */}
      <LazySection>
        <Suspense fallback={<div className="h-96 bg-base-200 animate-pulse" />}>
          <CategoryShowcase 
            categories={mockCategories}
            title="Shop by Category"
            subtitle="Discover premium products across all our categories"
          />
        </Suspense>
      </LazySection>

      {/* 4. Featured Products Section - P0 Priority */}
      <Suspense fallback={<div className="h-96 bg-base-200 animate-pulse" />}>
        <FeaturedProducts 
          title="Best Sellers"
          subtitle="Most popular products loved by our customers"
          products={bestSellerProducts}
          showSocialProof={true}
        />
      </Suspense>

      {/* 5. Promotional Sections - P1 Priority */}
      <Suspense fallback={<div className="h-64 bg-base-200 animate-pulse" />}>
        <PromotionalSection 
          flashSales={mockPromotions.flashSales}
          seasonalOffers={mockPromotions.seasonalOffers}
        />
      </Suspense>

      {/* 6. Featured Brands Section */}
      <section className="py-16 bg-base-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-base-content mb-4">
              Featured Brands
            </h2>
            <p className="text-xl text-base-content/70 max-w-2xl mx-auto">
              Discover products from world-renowned luxury brands
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {featuredBrands.map((brand) => (
              <div 
                key={brand.id} 
                className="flex items-center justify-center p-6 bg-base-200 rounded-lg hover:shadow-lg transition-all duration-300 group"
              >
                <img 
                  src={brand.logo} 
                  alt={brand.name}
                  className="h-12 object-contain opacity-70 group-hover:opacity-100 transition-opacity"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. New Arrivals Section */}
      <Suspense fallback={<div className="h-96 bg-base-200 animate-pulse" />}>
        <FeaturedProducts 
          title="New Arrivals"
          subtitle="Latest additions to our luxury collection"
          products={newProducts}
          showSocialProof={false}
          backgroundColor="bg-base-200"
        />
      </Suspense>

      {/* 8. Social Proof Section - P1 Priority */}
      <Suspense fallback={<div className="h-64 bg-base-200 animate-pulse" />}>
        <SocialProofSection 
          testimonials={mockTestimonials}
          title="What Our Customers Say"
          subtitle="Join thousands of satisfied customers worldwide"
        />
      </Suspense>

      {/* 9. Trending Products */}
      <Suspense fallback={<div className="h-96 bg-base-200 animate-pulse" />}>
        <FeaturedProducts 
          title="Trending Now"
          subtitle="Products that are popular right now"
          products={trendingProducts}
          showSocialProof={true}
        />
      </Suspense>

      {/* 10. Content Section - P2 Priority */}
      <Suspense fallback={<div className="h-64 bg-base-200 animate-pulse" />}>
        <ContentSection 
          blogPosts={mockBlogPosts}
          title="Expert Guides & Tips"
          subtitle="Learn from our experts and make informed purchases"
        />
      </Suspense>

      {/* 11. About/Story Section - P2 Priority */}
      <section className="py-20 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-base-content mb-6">
              Our Story
            </h2>
            <p className="text-xl text-base-content/80 mb-8 leading-relaxed">
              Since 2024, LuxeMarket has been the premier destination for authentic luxury goods. 
              We partner with authorized dealers worldwide to bring you the finest watches, perfumes, 
              eyewear, and accessories. Every product is guaranteed authentic with comprehensive 
              warranties and world-class customer service.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">2M+</div>
                <div className="text-base-content/70">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">50+</div>
                <div className="text-base-content/70">Luxury Brands</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">100%</div>
                <div className="text-base-content/70">Authentic Products</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">24/7</div>
                <div className="text-base-content/70">Customer Support</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. Newsletter & Final CTA Section */}
      <section className="py-16 bg-neutral text-neutral-content">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">
              Stay Updated with LuxeMarket
            </h2>
            <p className="text-lg mb-8 opacity-90">
              Be the first to know about new arrivals, exclusive deals, and luxury lifestyle tips.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto mb-8">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="input input-bordered flex-1 text-base-content"
                aria-label="Email address for newsletter"
              />
              <button className="btn btn-primary px-8">
                Subscribe
              </button>
            </div>
            <p className="text-sm opacity-70">
              Join 500,000+ subscribers. Unsubscribe anytime. Privacy policy protected.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

// Generate metadata for SEO
export async function generateMetadata() {
  return {
    title: 'LuxeMarket - Premium Marketplace for Luxury Goods | Watches, Perfumes, Accessories',
    description: 'Discover authentic luxury products from top brands. Premium watches, designer perfumes, luxury goggles, and exclusive accessories. Free shipping, 30-day returns, 100% authentic guarantee.',
    keywords: [
      'luxury marketplace',
      'premium watches',
      'designer perfumes',
      'luxury accessories',
      'authentic luxury goods',
      'luxury goggles',
      'premium eyewear',
      'luxury shopping',
      'high-end products',
      'authorized dealers'
    ],
    openGraph: {
      title: 'LuxeMarket - Premium Marketplace for Luxury Goods',
      description: 'Discover authentic luxury products from top brands with guaranteed authenticity and worldwide shipping.',
      type: 'website',
      images: [
        {
          url: '/api/placeholder/1200/630',
          width: 1200,
          height: 630,
          alt: 'LuxeMarket - Premium Luxury Marketplace',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'LuxeMarket - Premium Marketplace for Luxury Goods',
      description: 'Discover authentic luxury products from top brands with guaranteed authenticity.',
      images: ['/api/placeholder/1200/630'],
    },
    alternates: {
      canonical: 'https://luxemarket.com',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  }
}