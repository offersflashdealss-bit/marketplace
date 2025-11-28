import { mutation } from "./_generated/server";
import { v } from "convex/values";

// Utility to migrate external images to Convex storage
// This doesn't change existing data, just provides migration tools
export const migrateProductImages = mutation({
  args: {
    productId: v.id("products"),
    adminSecret: v.optional(v.string())
  },
  handler: async (ctx, args) => {
    // Security check
    const configured = process.env.CONVEX_ADMIN_SECRET;
    if (configured) {
      if (!args.adminSecret || args.adminSecret !== configured) {
        throw new Error('Unauthorized: missing or invalid admin secret for migrateProductImages');
      }
    } else {
      throw new Error('Unauthorized: server admin secret not configured; contact operator');
    }

    const product = await ctx.db.get(args.productId);
    if (!product) {
      throw new Error("Product not found");
    }

    // Analyze current images
    const externalImages = product.images?.filter(img => 
      !img.includes('.convex.cloud') && !img.includes('convex.site')
    ) || [];

    const convexImages = product.images?.filter(img => 
      img.includes('.convex.cloud') || img.includes('convex.site')
    ) || [];

    return {
      productName: product.name,
      totalImages: product.images?.length || 0,
      externalImages: externalImages.length,
      convexImages: convexImages.length,
      needsMigration: externalImages.length > 0,
      imageUrls: product.images || []
    };
  },
});

// Check all products for migration status
export const checkAllProductsMigration = mutation({
  args: {
    adminSecret: v.optional(v.string())
  },
  handler: async (ctx, args) => {
    // Security check
    const configured = process.env.CONVEX_ADMIN_SECRET;
    if (configured) {
      if (!args.adminSecret || args.adminSecret !== configured) {
        throw new Error('Unauthorized: missing or invalid admin secret');
      }
    } else {
      throw new Error('Unauthorized: server admin secret not configured; contact operator');
    }

    const products = await ctx.db.query("products").collect();
    
    const migrationStatus = products.map(product => {
      const externalImages = product.images?.filter(img => 
        !img.includes('.convex.cloud') && !img.includes('convex.site')
      ) || [];

      return {
        productId: product._id,
        productName: product.name,
        slug: product.slug,
        totalImages: product.images?.length || 0,
        externalImages: externalImages.length,
        needsMigration: externalImages.length > 0
      };
    });

    const totalProducts = products.length;
    const productsNeedingMigration = migrationStatus.filter(p => p.needsMigration).length;
    const totalExternalImages = migrationStatus.reduce((sum, p) => sum + p.externalImages, 0);

    return {
      summary: {
        totalProducts,
        productsNeedingMigration,
        totalExternalImages,
        migrationComplete: productsNeedingMigration === 0
      },
      productDetails: migrationStatus
    };
  },
});