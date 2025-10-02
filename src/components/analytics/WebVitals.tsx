'use client'

import { useEffect } from 'react'
import { onCLS, onINP, onFCP, onLCP, onTTFB } from 'web-vitals'

export default function WebVitals() {
  useEffect(() => {
    if (typeof window === 'undefined') return

    // Only track in production
    if (process.env.NODE_ENV !== 'production') return

    const sendToAnalytics = (metric: any) => {
      // Send to your analytics service
      console.log('Web Vital:', metric.name, metric.value)
      
      // Example: Send to Google Analytics
      if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', metric.name, {
          event_category: 'Web Vitals',
          value: Math.round(metric.name === 'CLS' ? metric.value * 1000 : metric.value),
          event_label: metric.id,
          non_interaction: true,
        })
      }
    }

    // Measure Core Web Vitals
    onCLS(sendToAnalytics)
    onINP(sendToAnalytics)
    onFCP(sendToAnalytics)
    onLCP(sendToAnalytics)
    onTTFB(sendToAnalytics)
  }, [])

  return null
}