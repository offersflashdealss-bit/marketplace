import { mutation } from "./_generated/server";
import { v } from "convex/values";

export const cleanupDuplicateProduct = mutation({
  args: {},
  handler: async (ctx) => {
    // Delete the duplicate product with no reviews
    await ctx.db.delete("j575y2t4j22zhevs9910t960257ttp0e" as any);
    return { success: true };
  },
});