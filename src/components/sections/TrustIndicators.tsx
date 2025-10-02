interface TrustIndicator {
  icon: string
  title: string
  description: string
}

interface TrustIndicatorsProps {
  indicators: TrustIndicator[]
}

export default function TrustIndicators({ indicators }: TrustIndicatorsProps) {
  return (
    <section className="py-8 bg-base-100 border-b border-base-300">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {indicators.map((indicator, index) => (
            <div 
              key={index}
              className="flex flex-col items-center text-center group"
            >
              <div className="text-3xl mb-2 group-hover:scale-110 transition-transform duration-300">
                {indicator.icon}
              </div>
              <h3 className="font-semibold text-sm text-base-content mb-1">
                {indicator.title}
              </h3>
              <p className="text-xs text-base-content/70">
                {indicator.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}