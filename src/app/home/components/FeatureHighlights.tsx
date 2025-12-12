interface FeatureHighlightsProps {
  product?: any // Optional product prop - if not provided, uses default features
}

export function FeatureHighlights({ product }: FeatureHighlightsProps) {
  // Use product features if provided, otherwise use default ChronoX Pro features
  const productFeatures = product?.features || [
    {
      title: '2-year international warranty',
      description: 'Full coverage worldwide',
    },
    {
      title: 'Free 30-day returns & express shipping',
      description: 'Fast and secure delivery',
    },
    {
      title: 'Secure checkout via SSL encryption',
      description: 'Your data is protected',
    },
  ]

  const features = [
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-4.5 h-4.5 text-emerald-400"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M20 7 10 17l-5-5"></path>
        </svg>
      ),
      iconBg: 'bg-emerald-500/10 border-emerald-500/20',
      title: productFeatures[0]?.title || 'Premium Materials',
      description:
        productFeatures[0]?.description ||
        '316L steel case, sapphire crystal with AR coating, and ceramic bezel for lasting clarity.',
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-4.5 h-4.5 text-sky-400"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M3 7h11v8H3z"></path>
          <path d="M14 10h4l4 3v2h-8z"></path>
          <circle cx="7.5" cy="17.5" r="1.5"></circle>
          <circle cx="18.5" cy="17.5" r="1.5"></circle>
        </svg>
      ),
      iconBg: 'bg-sky-500/10 border-sky-500/20',
      title: productFeatures[1]?.title || 'Adventure‑Ready',
      description:
        productFeatures[1]?.description ||
        '10 ATM water resistance and screw‑down crown ensure reliability on land and sea.',
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-4.5 h-4.5 text-amber-400"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path>
        </svg>
      ),
      iconBg: 'bg-amber-500/10 border-amber-500/20',
      title: productFeatures[2]?.title || 'Beloved by Owners',
      description:
        productFeatures[2]?.description ||
        '4.8 average rating from 120+ verified buyers across the globe.',
    },
  ]

  return (
    <section className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
      {features.map((feature, index) => (
        <div
          key={index}
          className="rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-5"
        >
          <div className="flex items-start gap-3">
            <div className={`p-2 rounded-md ${feature.iconBg}`}>{feature.icon}</div>
            <div>
              <h3 className="text-sm font-medium text-white">{feature.title}</h3>
              <p className="text-sm text-white/70 mt-1">{feature.description}</p>
            </div>
          </div>
        </div>
      ))}
    </section>
  )
}
