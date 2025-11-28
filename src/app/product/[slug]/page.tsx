import type { Metadata } from 'next'
import { DynamicProductPage } from './DynamicProductPage'
import { generateSlug } from '../../../lib/utils'

interface ProductPageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params
  // Convert slug back to a readable name for metadata
  const productName = slug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')

  return {
    title: `${productName} | Premium Timepiece Collection`,
    description: `Discover the ${productName} - a premium timepiece featuring exceptional craftsmanship, precision engineering, and luxury design.`,
    keywords: ['luxury watches', 'premium timepieces', productName, 'chronograph', 'automatic watch'],
    openGraph: {
      title: `${productName} | Premium Timepiece Collection`,
      description: `Discover the ${productName} - a premium timepiece featuring exceptional craftsmanship, precision engineering, and luxury design.`,
      type: 'website',
    },
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params
  return <DynamicProductPage slug={slug} />
}