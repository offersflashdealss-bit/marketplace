import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import EnhancedLuxuryHeader from '@/components/layout/EnhancedHeader'
import DaisyUIFooter from '@/components/layout/DaisyUIFooter'
import WebVitals from '@/components/analytics/WebVitals'
import StructuredData from '@/components/seo/StructuredData'
import SkipNavigation from '@/components/ui/SkipNavigation'
import { CartProvider } from '@/contexts/CartContext'
import { SITE_CONFIG } from '@/lib/constants'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
})

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: 'LuxeMarket - Premium Marketplace for Luxury Goods',
    template: `%s | LuxeMarket`,
  },
  description: 'Discover authentic luxury products from various categories. Premium marketplace with quality guaranteed. Shop perfumes, goggles, accessories and more from top brands.',
  keywords: [
    'luxury marketplace',
    'premium goods',
    'premium perfumes',
    'designer goggles',
    'luxury accessories',
    'authentic luxury',
    'chanel',
    'hermès',
    'ray-ban',
    'luxury shopping',
    'premium brands',
    'fashion marketplace',
    'designer products'
  ],
  authors: [
    {
      name: 'LuxeMarket',
      url: SITE_CONFIG.url,
    },
  ],
  creator: 'LuxeMarket',
  publisher: 'LuxeMarket',
  category: 'e-commerce',
  classification: 'Luxury Marketplace',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_CONFIG.url,
    title: 'LuxeMarket - Premium Marketplace for Luxury Goods',
    description: 'Discover authentic luxury products from various categories. Quality guaranteed.',
    siteName: 'LuxeMarket',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'LuxeMarket - Premium Marketplace for Luxury Goods',
        type: 'image/jpeg',
      },
      {
        url: '/images/og-image-square.jpg',
        width: 1200,
        height: 1200,
        alt: 'LuxeMarket Logo',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LuxeMarket - Premium Marketplace for Luxury Goods',
    description: 'Discover authentic luxury products from various categories. Quality guaranteed.',
    images: ['/images/og-image.jpg'],
    creator: '@luxemarket',
    site: '@luxemarket',
  },
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
      noimageindex: false,
    },
  },
  alternates: {
    canonical: SITE_CONFIG.url,
    languages: {
      'en-US': SITE_CONFIG.url,
    },
  },
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
  },
  other: {
    'theme-color': '#1a202c',
    'msapplication-TileColor': '#1a202c',
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'black-translucent',
    'format-detection': 'telephone=no',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  // Header navigation data - Multi-category marketplace
  const navigation = [
    {
      title: 'Watches',
      href: '/watches',
      hasDropdown: true,
      dropdownItems: [
        { title: 'Premium Watches', href: '/watches/premium' },
        { title: 'Sport Watches', href: '/watches/sport' },
        { title: 'Smart Watches', href: '/watches/smart' },
        { title: 'Dress Watches', href: '/watches/dress' },
        { title: 'Vintage Watches', href: '/watches/vintage' },
      ]
    },
    {
      title: 'Perfumes',
      href: '/perfumes',
      hasDropdown: true,
      dropdownItems: [
        { title: 'Men\'s Fragrances', href: '/perfumes/men' },
        { title: 'Women\'s Fragrances', href: '/perfumes/women' },
        { title: 'Unisex Fragrances', href: '/perfumes/unisex' },
        { title: 'Luxury Perfumes', href: '/perfumes/luxury' },
        { title: 'Designer Brands', href: '/perfumes/designer' },
      ]
    },
    {
      title: 'Goggles',
      href: '/goggles',
      hasDropdown: true,
      dropdownItems: [
        { title: 'Sunglasses', href: '/goggles/sunglasses' },
        { title: 'Swimming Goggles', href: '/goggles/swimming' },
        { title: 'Safety Goggles', href: '/goggles/safety' },
        { title: 'Sports Eyewear', href: '/goggles/sports' },
        { title: 'Fashion Eyewear', href: '/goggles/fashion' },
      ]
    },
    {
      title: 'Accessories',
      href: '/accessories',
      hasDropdown: true,
      dropdownItems: [
        { title: 'Jewelry', href: '/accessories/jewelry' },
        { title: 'Bags & Purses', href: '/accessories/bags' },
        { title: 'Belts', href: '/accessories/belts' },
        { title: 'Wallets', href: '/accessories/wallets' },
        { title: 'Tech Accessories', href: '/accessories/tech' },
      ]
    },
    { title: 'About', href: '/about' },
    { title: 'Contact', href: '/contact' },
  ];

  // Footer data - Multi-category marketplace
  const footerLinks = {
    collections: [
      { name: 'Premium Watches', href: '/watches' },
      { name: 'Premium Perfumes', href: '/perfumes' },
      { name: 'Designer Goggles', href: '/goggles' },
      { name: 'Luxury Accessories', href: '/accessories' },
    ],
    brands: [
      { name: 'Rolex', href: '/brands/rolex' },
      { name: 'Chanel', href: '/brands/chanel' },
      { name: 'Ray-Ban', href: '/brands/ray-ban' },
      { name: 'Hermès', href: '/brands/hermes' },
      { name: 'View All Brands', href: '/brands' },
    ],
    support: [
      { name: 'Customer Service', href: '/support' },
      { name: 'Shipping & Returns', href: '/shipping' },
      { name: 'Size Guide', href: '/size-guide' },
      { name: 'Product Care', href: '/care' },
      { name: 'Warranty', href: '/warranty' },
    ],
    company: [
      { name: 'About Us', href: '/about' },
      { name: 'Contact', href: '/contact' },
      { name: 'Terms', href: '/terms' },
      { name: 'Privacy', href: '/privacy' },
    ],
  };

  const socialLinks = [
    { platform: 'Facebook', url: '#', icon: 'facebook', label: 'Follow us on Facebook' },
    { platform: 'Instagram', url: '#', icon: 'instagram', label: 'Follow us on Instagram' },
    { platform: 'Twitter', url: '#', icon: 'twitter', label: 'Follow us on Twitter' },
    { platform: 'YouTube', url: '#', icon: 'youtube', label: 'Subscribe to our channel' },
  ];

  const companyInfo = {
    name: 'LuxeMarket',
    tagline: 'Premium Marketplace for Luxury Goods',
    description: 'Discover authentic luxury products from various categories. Quality guaranteed.',
    foundedYear: 2024,
    certifications: ['Authorized Dealer', 'Authentic Guarantee', 'Global Shipping', '30-Day Returns'],
  };

  return (
    <html lang="en" data-theme="luxury-tropical">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        <CartProvider>
          <SkipNavigation />
          <div className="flex min-h-screen flex-col">
            <header id="navigation" role="banner">
              <EnhancedLuxuryHeader navigation={navigation} />
            </header>
            <main id="main-content" className="flex-1" role="main" tabIndex={-1}>
              {children}
            </main>
            <footer id="footer" role="contentinfo">
              <DaisyUIFooter
                footerLinks={footerLinks}
                socialLinks={socialLinks}
                companyInfo={companyInfo}
              />
            </footer>
          </div>
        </CartProvider>
        <WebVitals />
        <StructuredData 
          type="Organization" 
          data={{
            name: companyInfo.name,
            description: companyInfo.description,
            url: SITE_CONFIG.url,
            logo: `${SITE_CONFIG.url}/images/logo.png`,
            telephone: '+1-800-LUXE-MARKET',
            socialLinks
          }}
        />
        <StructuredData 
          type="WebSite" 
          data={{
            name: SITE_CONFIG.name,
            description: SITE_CONFIG.description,
            url: SITE_CONFIG.url
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try { 
                document.documentElement.setAttribute("data-theme", localStorage.getItem("theme") || "luxury-tropical");
              } catch (e) {}
            `,
          }}
        />
      </body>
    </html>
  )
}
