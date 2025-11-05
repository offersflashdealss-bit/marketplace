import { mutation } from "./_generated/server";

export const seedProducts = mutation({
  args: {},
  handler: async (ctx) => {
    // Insert the ChronoX Pro watch with exact same data from your components
    const chronoxPro = await ctx.db.insert("products", {
      name: "ChronoX Pro — Automatic",
      description: "Precision-engineered timepiece with sapphire crystal, 10ATM water resistance, and Swiss automatic movement.",
      price: 649,
      originalPrice: 799,
      rating: 4.2,
      reviewCount: 128,
      colors: [
        { name: "Black Steel", className: "bg-gradient-to-br from-neutral-700 to-neutral-900" },
        { name: "Silver", className: "bg-gradient-to-br from-slate-200 to-slate-400" },
        { name: "Midnight Blue", className: "bg-gradient-to-br from-blue-700 to-indigo-800" }
      ],
      straps: ["Steel Bracelet", "Leather", "Rubber", "NATO"],
      specs: {
        movement: "Swiss Automatic (Sellita SW200‑1)",
        powerReserve: "38 hours",
        case: "316L Stainless Steel, 40mm",
        crystal: "Sapphire with AR coating",
        waterResistance: "10 ATM (100m)",
        lume: "Swiss Super‑LumiNova BGW9",
        thickness: "11.2mm",
        lugWidth: "20mm",
        model: "CX‑P01",
        included: "Presentation box, warranty card, polishing cloth, extra spring bars"
      },
      images: [
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1594534475808-b18fc33b045e?q=80&w=1600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1548181207-7c64e4085d99?q=80&w=1600&auto=format&fit=crop"
      ],
      features: [
        {
          title: "2-year international warranty",
          description: "Full coverage worldwide"
        },
        {
          title: "Free 30-day returns & express shipping",
          description: "Fast and secure delivery"
        },
        {
          title: "Secure checkout via SSL encryption",
          description: "Your data is protected"
        }
      ]
    });

    return { productId: chronoxPro };
  },
});