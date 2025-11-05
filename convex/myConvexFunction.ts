import { query } from "./_generated/server";

export const my_convex_function = query({
  args: {},
  handler: async (ctx) => {
    return {
      message: "Hello from Convex!",
      timestamp: new Date().toISOString(),
      success: true
    };
  },
});