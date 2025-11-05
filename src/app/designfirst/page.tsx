import type { Metadata } from 'next'
import { HomePage } from './components/HomePage'

export const metadata: Metadata = {
  title: 'ChronoX Market — First‑Copy Luxury Watches, Accessories & Perfumes',
  description:
    'ChronoX Market — curated first‑copy luxury watches, accessories, and perfumes. Premium look, fair prices, fast shipping, secure checkout.',
}

export default function DesignFirstPage() {
  return <HomePage />
}
