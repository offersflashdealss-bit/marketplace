import type { Metadata } from 'next'
import { ProductPage } from '../components/ProductPage'

export const metadata: Metadata = {
  title: 'ChronoX Pro — Premium Automatic Watch | Product Page',
  description:
    'ChronoX Pro — a premium automatic watch with sapphire crystal, 10ATM water resistance, and Swiss movement. Explore specs, reviews, and best sellers.',
}

export default function StaticProductPage() {
  return <ProductPage />
}
