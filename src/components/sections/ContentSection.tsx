import Link from 'next/link'

interface BlogPost {
  id: string
  title: string
  excerpt: string
  image: string
  author: string
  publishedAt: string
  category: string
  readTime: string
}

interface ContentSectionProps {
  blogPosts: BlogPost[]
  title: string
  subtitle: string
}

export default function ContentSection({ blogPosts, title, subtitle }: ContentSectionProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  if (!blogPosts || blogPosts.length === 0) {
    return null
  }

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

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {blogPosts.map((post) => (
            <article key={post.id} className="group">
              <div className="card bg-base-100 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                {/* Featured Image */}
                <figure className="relative h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <div className="badge badge-primary badge-sm font-semibold">
                      {post.category}
                    </div>
                  </div>
                </figure>

                {/* Card Body */}
                <div className="card-body p-6">
                  {/* Meta Information */}
                  <div className="flex items-center gap-4 text-sm text-base-content/60 mb-3">
                    <span>{formatDate(post.publishedAt)}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                    <span>•</span>
                    <span>By {post.author}</span>
                  </div>

                  {/* Title */}
                  <h3 className="card-title text-xl font-bold text-base-content mb-3 leading-tight">
                    <Link 
                      href={`/blog/${post.id}`}
                      className="hover:text-primary transition-colors line-clamp-2"
                    >
                      {post.title}
                    </Link>
                  </h3>

                  {/* Excerpt */}
                  <p className="text-base-content/70 mb-6 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>

                  {/* Read More Link */}
                  <div className="card-actions">
                    <Link 
                      href={`/blog/${post.id}`}
                      className="btn btn-ghost btn-sm text-primary font-semibold p-0 h-auto min-h-0 hover:bg-transparent group"
                    >
                      Read Full Article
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
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Content Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Link 
            href="/blog/category/guides" 
            className="card bg-gradient-to-br from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200 border border-blue-200 transition-all duration-300 group"
          >
            <div className="card-body items-center text-center p-6">
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                📖
              </div>
              <h4 className="card-title text-lg font-bold text-blue-800 mb-2">
                Buying Guides
              </h4>
              <p className="text-sm text-blue-700">
                Expert advice on choosing the perfect luxury products
              </p>
            </div>
          </Link>

          <Link 
            href="/blog/category/care" 
            className="card bg-gradient-to-br from-green-50 to-green-100 hover:from-green-100 hover:to-green-200 border border-green-200 transition-all duration-300 group"
          >
            <div className="card-body items-center text-center p-6">
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                🛠️
              </div>
              <h4 className="card-title text-lg font-bold text-green-800 mb-2">
                Care & Maintenance
              </h4>
              <p className="text-sm text-green-700">
                Keep your luxury items in pristine condition
              </p>
            </div>
          </Link>

          <Link 
            href="/blog/category/trends" 
            className="card bg-gradient-to-br from-purple-50 to-purple-100 hover:from-purple-100 hover:to-purple-200 border border-purple-200 transition-all duration-300 group"
          >
            <div className="card-body items-center text-center p-6">
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                ✨
              </div>
              <h4 className="card-title text-lg font-bold text-purple-800 mb-2">
                Style & Trends
              </h4>
              <p className="text-sm text-purple-700">
                Stay updated with the latest luxury fashion trends
              </p>
            </div>
          </Link>

          <Link 
            href="/blog/category/investment" 
            className="card bg-gradient-to-br from-orange-50 to-orange-100 hover:from-orange-100 hover:to-orange-200 border border-orange-200 transition-all duration-300 group"
          >
            <div className="card-body items-center text-center p-6">
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                📈
              </div>
              <h4 className="card-title text-lg font-bold text-orange-800 mb-2">
                Investment Tips
              </h4>
              <p className="text-sm text-orange-700">
                Learn about luxury goods as investment opportunities
              </p>
            </div>
          </Link>
        </div>

        {/* Newsletter Subscription for Blog Updates */}
        <div className="bg-gradient-to-r from-base-200 to-base-300 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-base-content mb-3">
            Stay Informed
          </h3>
          <p className="text-base-content/70 mb-6 max-w-2xl mx-auto">
            Subscribe to our blog and never miss expert tips, buying guides, and the latest trends in luxury goods.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="input input-bordered flex-1"
              aria-label="Email for blog updates"
            />
            <button className="btn btn-primary px-8">
              Subscribe
            </button>
          </div>
          
          <p className="text-xs text-base-content/50 mt-4">
            Weekly digest • Unsubscribe anytime • Privacy protected
          </p>
        </div>

        {/* View All Blog Posts CTA */}
        <div className="text-center mt-12">
          <Link 
            href="/blog"
            className="btn btn-outline btn-lg px-8"
          >
            View All Articles
          </Link>
        </div>
      </div>
    </section>
  )
}