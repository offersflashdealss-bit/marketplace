'use client'

interface Product {
  _id: string
  name: string
  specs: {
    movement: string
    powerReserve: string
    case: string
    crystal: string
    waterResistance: string
    lume: string
    thickness: string
    lugWidth: string
    model: string
    included: string
  }
}

interface DynamicProductSpecsProps {
  product: Product
}

export function DynamicProductSpecs({ product }: DynamicProductSpecsProps) {
  const specEntries = [
    { label: 'Movement', value: product.specs.movement },
    { label: 'Power Reserve', value: product.specs.powerReserve },
    { label: 'Case', value: product.specs.case },
    { label: 'Crystal', value: product.specs.crystal },
    { label: 'Water Resistance', value: product.specs.waterResistance },
    { label: 'Lume', value: product.specs.lume },
    { label: 'Thickness', value: product.specs.thickness },
    { label: 'Lug Width', value: product.specs.lugWidth },
    { label: 'Model', value: product.specs.model },
    { label: 'Included', value: product.specs.included },
  ]

  return (
    <section className="w-full bg-white/[0.02] border-y border-white/10 py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-semibold text-white mb-4">
            Technical Specifications
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Detailed technical information about {product.name}
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {specEntries.map((spec, index) => (
              <div
                key={index}
                className="flex justify-between items-start p-4 rounded-lg border border-white/10 bg-white/[0.03]"
              >
                <span className="text-white/70 text-sm font-medium min-w-0 flex-shrink-0 pr-4">
                  {spec.label}
                </span>
                <span className="text-white text-sm text-right">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.05] border border-white/10">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4 text-green-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M12 3l7 4v5c0 5-3.5 8-7 9-3.5-1-7-4-7-9V7l7-4z"></path>
              <path d="M9 12l2 2 4-4"></path>
            </svg>
            <span className="text-white/80 text-sm">
              All specifications verified and guaranteed
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}