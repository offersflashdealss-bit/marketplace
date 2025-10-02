import Link from 'next/link'

interface Category {
  id: string
  name: string
  slug: string
  description: string
  image: string
  productCount: number
  subcategories?: string[]
  trending?: boolean
}

interface CategoryShowcaseProps {
  categories: Category[]
  title: string
  subtitle: string
}

export default function CategoryShowcase({ categories, title, subtitle }: CategoryShowcaseProps) {
  return (
    <section className="py-16 lg:py-24 bg-base-100">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-base-content mb-4">
            {title}
          </h2>
          <p className="text-xl text-base-content/70 max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>

        {/* Categories Grid - 4 Column as per PRD */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/${category.slug}`}
              className="group block"
            >
              <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                {/* Category Image */}
                <figure className="relative h-64 overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  {/* Trending Badge */}
                  {category.trending && (
                    <div className="absolute top-4 left-4 badge badge-warning badge-sm font-semibold">
                      Trending
                    </div>
                  )}
                  {/* Overlay on Hover */}
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </figure>

                {/* Card Body */}
                <div className="card-body">
                  <h3 className="card-title text-xl font-bold text-base-content group-hover:text-primary transition-colors">
                    {category.name}
                    {/* Product Count Badge */}
                    <div className="badge badge-secondary badge-sm">
                      {category.productCount.toLocaleString()}
                    </div>
                  </h3>
                  
                  <p className="text-base-content/70 mb-4">
                    {category.description}
                  </p>

                  {/* Subcategories Preview */}
                  {category.subcategories && category.subcategories.length > 0 && (
                    <div className="mb-4">
                      <div className="flex flex-wrap gap-1">
                        {category.subcategories.slice(0, 3).map((sub, index) => (
                          <span 
                            key={index}
                            className="badge badge-outline badge-xs"
                          >
                            {sub}
                          </span>
                        ))}
                        {category.subcategories.length > 3 && (
                          <span className="badge badge-outline badge-xs">
                            +{category.subcategories.length - 3}
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="card-actions justify-end">
                    <button className="btn btn-primary btn-sm group-hover:btn-secondary transition-all duration-300">
                      Explore
                      <svg 
                        className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path 
                          strokeLinecap="round" 
                          strokeLinejoin="round" 
                          strokeWidth={2} 
                          d="M9 5l7 7-7 7" 
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Categories CTA */}
        <div className="text-center mt-12">
          <Link 
            href="/categories"
            className="btn btn-outline btn-lg px-8"
          >
            View All Categories
          </Link>
        </div>
      </div>
    </section>
  )
}