import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  products: defineTable({
    name: v.string(),
    description: v.string(),
    price: v.number(),
    originalPrice: v.optional(v.number()),
    rating: v.number(),
    reviewCount: v.number(),
    colors: v.array(v.object({
      name: v.string(),
      className: v.string()
    })),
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
      included: v.string()
    }),
    images: v.array(v.string()),
    features: v.array(v.object({
      title: v.string(),
      description: v.string()
    }))
  })
});