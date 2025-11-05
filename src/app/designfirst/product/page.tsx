import type { Metadata } from 'next'
import { DesignFirstProductPage } from '../components/DesignFirstProductPage'

export const metadata: Metadata = {
  title: 'ChronoX Pro — Premium Automatic Watch | DesignFirst Product',
  description:
    'ChronoX Pro — a premium automatic watch with sapphire crystal, 10ATM water resistance, and Swiss movement. Explore specs, reviews, and best sellers.',
}

export default function ProductPage() {
  return <DesignFirstProductPage />
}
