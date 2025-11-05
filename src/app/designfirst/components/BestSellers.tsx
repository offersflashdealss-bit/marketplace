export function BestSellers() {
  const products = [
    {
      name: 'ChronoX GMT — Dual Time',
      price: '$729',
      originalPrice: '$849',
      image:
        'https://images.unsplash.com/photo-1511385348-a52b4a160dc2?q=80&w=1965&auto=format&fit=crop',
      isNew: true,
    },
    {
      name: 'ChronoX Diver — 200M',
      price: '$699',
      originalPrice: null,
      image: 'https://images.unsplash.com/photo-1642615835477-d303d7dc9ee9?w=1080&q=80',
      isNew: false,
    },
  ]

  return (
    <section id="best-sellers" className="border-t border-white/10 bg-white/[0.02]">
      <div className="md:px-6 md:py-16 max-w-7xl mr-auto ml-auto pt-12 pr-4 pb-12 pl-4">
        <div className="flex items-end justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white">
            Best Sellers
          </h2>
          <a href="#" className="text-sm text-white/70 hover:text-white transition">
            View all
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <article
              key={index}
              className="group rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent overflow-hidden"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition"
                />
                <button
                  className="absolute top-3 right-3 p-2 rounded-md border border-white/10 bg-black/30 hover:bg-black/50 transition"
                  aria-label="Wishlist"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4.5 h-4.5 text-white/90"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M19 14.5 12 21l-7-6.5a5 5 0 1 1 7-7 5 5 0 0 1 7 7Z"></path>
                  </svg>
                </button>
                {product.isNew && (
                  <div className="absolute bottom-3 left-3 px-2 py-1 rounded bg-black/40 border border-white/10 text-[11px]">
                    New
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="text-sm text-white/90">{product.name}</h3>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="text-white font-medium">{product.price}</span>
                  {product.originalPrice && (
                    <span className="text-white/50 line-through">{product.originalPrice}</span>
                  )}
                </div>
                <button className="mt-3 w-full px-3 py-2 rounded-md border border-white/10 bg-white/[0.04] hover:bg-white/[0.06] text-sm transition">
                  Add
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
