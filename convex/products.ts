import { query, mutation } from './_generated/server'
import { v } from 'convex/values'

// Require a server-side secret to allow product creation from clients.
// This makes accidental or unauthorized product inserts impossible unless
// the client provides the correct admin secret value set in the server env
// as CONVEX_ADMIN_SECRET. Seed scripts and server-side actions should use
// the secret or insert directly via ctx.db.
export const addProduct = mutation({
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
    // Admin secret is required from clients. Server-side seed files or actions
    // can either call ctx.db directly or provide this secret as an arg.
    adminSecret: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const configured = process.env.CONVEX_ADMIN_SECRET
    // If no secret configured, allow only server-side env (development fallback)
    if (configured) {
      if (!args.adminSecret || args.adminSecret !== configured) {
        throw new Error('Unauthorized: missing or invalid admin secret for addProduct')
      }
    } else {
      // If the environment does not set CONVEX_ADMIN_SECRET, be conservative
      // and refuse client creation (forces operator to explicitly set the env)
      throw new Error('Unauthorized: server admin secret not configured; contact operator')
    }

    // Remove adminSecret before inserting
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { adminSecret, ...insertable } = args as any

    const productId = await ctx.db.insert('products', insertable)
    return productId
  },
})

export const getProduct = query({
  args: { productId: v.id('products') },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.productId)
  },
})

export const getProductByName = query({
  args: { name: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query('products')
      .filter(q => q.eq(q.field('name'), args.name))
      .first()
  },
})

export const getProductBySlug = query({
  args: { slug: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query('products')
      .filter(q => q.eq(q.field('slug'), args.slug))
      .first()
  },
})

export const getAllProducts = query({
  args: {},
  handler: async ctx => {
    return await ctx.db.query('products').collect()
  },
})

export const updateProductWithSlug = mutation({
  args: {
    productId: v.id('products'),
    slug: v.string(),
    adminSecret: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const configured = process.env.CONVEX_ADMIN_SECRET
    if (configured) {
      if (!args.adminSecret || args.adminSecret !== configured) {
        throw new Error('Unauthorized: missing or invalid admin secret for updateProductWithSlug')
      }
    } else {
      throw new Error('Unauthorized: server admin secret not configured; contact operator')
    }

    await ctx.db.patch(args.productId, {
      slug: args.slug,
    })
    return 'Product updated with slug'
  },
})
