'use client'

interface Product {
  _id: string
  name: string
  features: Array<{
    title: string
    description: string
  }>
}

interface DynamicFeatureHighlightsProps {
  product: Product
}

export function DynamicFeatureHighlights({ product }: DynamicFeatureHighlightsProps) {
  return (
    <section className="mt-16 md:mt-20">
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-semibold text-white mb-4">
          Key Features
        </h2>
        <p className="text-white/60 max-w-2xl mx-auto">
          Discover what makes this timepiece exceptional
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {product.features.map((feature, index) => (
          <div
            key={index}
            className="p-6 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.05] transition-colors"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5 text-blue-400"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M12 3l7 4v5c0 5-3.5 8-7 9-3.5-1-7-4-7-9V7l7-4z"></path>
                  <path d="M9 12l2 2 4-4"></path>
                </svg>
              </div>
              <h3 className="font-semibold text-white">{feature.title}</h3>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}