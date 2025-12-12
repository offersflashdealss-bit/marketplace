import { mutation } from './_generated/server'
import { v } from 'convex/values'

// Server-side function to add products (bypasses client restrictions)
// Enhanced with image validation and processing
export const addNewProduct = mutation({
  args: {
    name: v.string(),
    slug: v.string(),
    description: v.string(),
    price: v.number(),
    originalPrice: v.optional(v.number()),
    rating: v.number(),
    reviewCount: v.number(),
    colors: v.array(
      v.object({
        name: v.string(),
        className: v.string(),
      })
    ),
    straps: v.array(v.string()),
    specs: v.object({
      movement: v.string(),
      powerReserve: v.string(),
      case: v.string(),
      crystal: v.string(),
      waterResistance: v.string(),
      lume: v.string(),
      thickness: v.string(),
      lugWidth: v.string(),
      model: v.string(),
      included: v.string(),
    }),
    images: v.array(v.string()),
    features: v.array(
      v.object({
        title: v.string(),
        description: v.string(),
      })
    ),
    // Optional: mark as using Convex storage
    usesConvexImages: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    // Check for duplicate slugs
    const existingProduct = await ctx.db
      .query('products')
      .filter(q => q.eq(q.field('slug'), args.slug))
      .first()

    if (existingProduct) {
      throw new Error(`Product with slug "${args.slug}" already exists`)
    }

    // Validate images (basic check)
    const validImages = args.images.filter(img => {
      try {
        new URL(img)
        return true
      } catch {
        return false
      }
    })

    if (validImages.length !== args.images.length) {
      console.warn(
        `Some invalid image URLs were filtered out. Original: ${args.images.length}, Valid: ${validImages.length}`
      )
    }

    // Create product with validated data
    const productData = {
      ...args,
      images: validImages,
      // Add metadata for tracking
      _metadata: {
        createdAt: Date.now(),
        usesConvexImages: args.usesConvexImages || false,
        imageCount: validImages.length,
      },
    }

    // Remove the metadata from the actual insert (not part of schema)
    const { _metadata, usesConvexImages, ...insertData } = productData

    const productId = await ctx.db.insert('products', insertData)

    return {
      productId,
      imageCount: validImages.length,
      slug: args.slug,
      usesConvexImages: args.usesConvexImages || false,
    }
  },
})
