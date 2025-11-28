import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const getReviews = query({
  args: {
    productId: v.id("products"),
    limit: v.optional(v.number()),
    offset: v.optional(v.number()),
    filter: v.optional(v.string()), // "All", "With photos", "5★", "4★", "3★", "2★", "1★"
    sortBy: v.optional(v.string()) // "newest", "oldest", "helpful"
  },
  handler: async (ctx, args) => {
    const { productId, limit = 6, offset = 0, filter = "All", sortBy = "newest" } = args;
    
    let reviews;
    
    // Apply filters
    if (filter === "With photos") {
      reviews = await ctx.db
        .query("reviews")
        .withIndex("by_photos", (q) => q.eq("productId", productId).eq("hasPhotos", true))
        .collect();
    } else if (filter.includes("★")) {
      const rating = parseInt(filter.charAt(0));
      reviews = await ctx.db
        .query("reviews")
        .withIndex("by_rating", (q) => q.eq("productId", productId).eq("rating", rating))
        .collect();
    } else {
      reviews = await ctx.db
        .query("reviews")
        .withIndex("by_product", (q) => q.eq("productId", productId))
        .collect();
    }
    
    // Apply sorting
    if (sortBy === "oldest") {
      reviews.sort((a, b) => a.createdAt - b.createdAt);
    } else if (sortBy === "helpful") {
      reviews.sort((a, b) => b.helpfulCount - a.helpfulCount);
    } else {
      // newest (default)
      reviews.sort((a, b) => b.createdAt - a.createdAt);
    }
    
    // Apply pagination
    const paginatedReviews = reviews.slice(offset, offset + limit);
    
    return {
      reviews: paginatedReviews,
      hasMore: offset + limit < reviews.length,
      total: reviews.length
    };
  },
});

export const getReviewStats = query({
  args: { productId: v.id("products") },
  handler: async (ctx, args) => {
    const reviews = await ctx.db
      .query("reviews")
      .withIndex("by_product", (q) => q.eq("productId", args.productId))
      .collect();
    
    if (reviews.length === 0) {
      return { averageRating: 0, totalReviews: 0, ratingDistribution: {} };
    }
    
    const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);
    const averageRating = totalRating / reviews.length;
    
    const ratingDistribution = reviews.reduce((acc, review) => {
      acc[review.rating] = (acc[review.rating] || 0) + 1;
      return acc;
    }, {} as Record<number, number>);
    
    return {
      averageRating: Math.round(averageRating * 10) / 10,
      totalReviews: reviews.length,
      ratingDistribution
    };
  },
});

export const addReview = mutation({
  args: {
    productId: v.id("products"),
    name: v.string(),
    avatar: v.string(),
    rating: v.number(),
    timeAgo: v.string(),
    verified: v.boolean(),
    text: v.string(),
    purchase: v.string(),
    images: v.array(v.string()),
    helpfulCount: v.number(),
    createdAt: v.number(),
    hasPhotos: v.boolean()
  },
  handler: async (ctx, args) => {
    const reviewId = await ctx.db.insert("reviews", args);
    return reviewId;
  },
});

export const incrementHelpfulCount = mutation({
  args: { reviewId: v.id("reviews") },
  handler: async (ctx, args) => {
    const review = await ctx.db.get(args.reviewId);
    if (!review) {
      throw new Error("Review not found");
    }
    
    await ctx.db.patch(args.reviewId, {
      helpfulCount: review.helpfulCount + 1,
    });
    
    return review.helpfulCount + 1;
  },
});