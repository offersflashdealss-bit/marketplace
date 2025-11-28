import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Generate upload URL for image uploads (admin only)
export const generateUploadUrl = mutation({
  args: {
    adminSecret: v.optional(v.string())
  },
  handler: async (ctx, args) => {
    // Security check (same as products mutations)
    const configured = process.env.CONVEX_ADMIN_SECRET;
    if (configured) {
      if (!args.adminSecret || args.adminSecret !== configured) {
        throw new Error('Unauthorized: missing or invalid admin secret for generateUploadUrl');
      }
    } else {
      throw new Error('Unauthorized: server admin secret not configured; contact operator');
    }

    return await ctx.storage.generateUploadUrl();
  },
});

// Store image and get URL (backward compatible - returns URL string)
export const uploadAndGetImageUrl = mutation({
  args: {
    storageId: v.id("_storage"),
    adminSecret: v.optional(v.string())
  },
  handler: async (ctx, args) => {
    // Security check
    const configured = process.env.CONVEX_ADMIN_SECRET;
    if (configured) {
      if (!args.adminSecret || args.adminSecret !== configured) {
        throw new Error('Unauthorized: missing or invalid admin secret for uploadAndGetImageUrl');
      }
    } else {
      throw new Error('Unauthorized: server admin secret not configured; contact operator');
    }

    // Get URL from storage ID
    const imageUrl = await ctx.storage.getUrl(args.storageId);
    
    if (!imageUrl) {
      throw new Error('Failed to generate URL for uploaded image');
    }

    return { imageUrl, storageId: args.storageId };
  },
});

// Add image to existing product (backward compatible)
export const addImageToProduct = mutation({
  args: {
    productId: v.id("products"),
    imageUrl: v.string(),
    adminSecret: v.optional(v.string())
  },
  handler: async (ctx, args) => {
    // Security check
    const configured = process.env.CONVEX_ADMIN_SECRET;
    if (configured) {
      if (!args.adminSecret || args.adminSecret !== configured) {
        throw new Error('Unauthorized: missing or invalid admin secret for addImageToProduct');
      }
    } else {
      throw new Error('Unauthorized: server admin secret not configured; contact operator');
    }

    const product = await ctx.db.get(args.productId);
    if (!product) {
      throw new Error("Product not found");
    }

    // Add to existing images array (maintains current structure)
    const updatedImages = [...(product.images || []), args.imageUrl];
    
    await ctx.db.patch(args.productId, {
      images: updatedImages
    });

    return { success: true, totalImages: updatedImages.length };
  },
});

// Get all images for a product (backward compatible)
export const getProductImages = query({
  args: { productId: v.id("products") },
  handler: async (ctx, args) => {
    const product = await ctx.db.get(args.productId);
    if (!product) return null;

    // Return existing images array (unchanged format)
    return product.images || [];
  },
});

// Helper function to check if URL is from Convex storage
export const isConvexStorageUrl = (url: string): boolean => {
  return url.includes('.convex.cloud') || url.includes('convex.site');
};

// Replace external image with Convex-hosted one
export const replaceExternalImage = mutation({
  args: {
    productId: v.id("products"),
    oldImageUrl: v.string(),
    newImageUrl: v.string(),
    adminSecret: v.optional(v.string())
  },
  handler: async (ctx, args) => {
    // Security check
    const configured = process.env.CONVEX_ADMIN_SECRET;
    if (configured) {
      if (!args.adminSecret || args.adminSecret !== configured) {
        throw new Error('Unauthorized: missing or invalid admin secret for replaceExternalImage');
      }
    } else {
      throw new Error('Unauthorized: server admin secret not configured; contact operator');
    }

    const product = await ctx.db.get(args.productId);
    if (!product) {
      throw new Error("Product not found");
    }

    // Replace the specific image URL
    const updatedImages = product.images?.map(img => 
      img === args.oldImageUrl ? args.newImageUrl : img
    ) || [];
    
    await ctx.db.patch(args.productId, {
      images: updatedImages
    });

    return { success: true, updatedImages };
  },
});