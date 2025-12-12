import { mutation } from './_generated/server'

/**
 * Migration function to add hardcoded homepage products to the database.
 * Run this once using Convex MCP to populate the database with all the products
 * currently hardcoded in the homepage components.
 */
export const migrateHomepageProducts = mutation({
  args: {},
  handler: async ctx => {
    const existingProducts = await ctx.db.query('products').collect()
    const existingSlugs = new Set(existingProducts.map(p => p.slug).filter(Boolean))

    const products = [
      // From NewArrivals.tsx - Product Card 1
      {
        name: 'CX Phantom — Auto 40',
        slug: 'cx-phantom-auto-40',
        description:
          'Sleek black steel automatic watch with precision movement and modern design. Perfect for everyday wear with exceptional build quality.',
        price: 649,
        originalPrice: 799,
        rating: 4.8,
        reviewCount: 12,
        colors: [
          { name: 'Black Steel', className: 'bg-gradient-to-br from-neutral-700 to-neutral-900' },
        ],
        straps: ['Steel Bracelet', 'Leather', 'NATO'],
        specs: {
          movement: 'Automatic',
          powerReserve: '40 hours',
          case: '316L Stainless Steel, 40mm',
          crystal: 'Sapphire with AR coating',
          waterResistance: '10 ATM (100m)',
          lume: 'Swiss Super‑LumiNova',
          thickness: '11mm',
          lugWidth: '20mm',
          model: 'CX-P40',
          included: 'Presentation box, warranty card, extra strap',
        },
        images: [
          'https://images.unsplash.com/photo-1642615835477-d303d7dc9ee9?w=1600&q=80&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1600&auto=format&fit=crop',
        ],
        features: [
          { title: 'Automatic Movement', description: 'Precision self-winding mechanism' },
          { title: 'Sapphire Crystal', description: 'Scratch-resistant protection' },
          { title: 'Water Resistant', description: '10 ATM / 100 meters' },
        ],
      },

      // From NewArrivals.tsx - Product Card 2
      {
        name: 'CX Traveler — GMT',
        slug: 'cx-traveler-gmt',
        description:
          'Dual-time GMT watch perfect for travelers. Track multiple time zones with style and precision. Premium build quality.',
        price: 729,
        originalPrice: 849,
        rating: 4.7,
        reviewCount: 8,
        colors: [
          { name: 'Silver', className: 'bg-gradient-to-br from-slate-200 to-slate-400' },
          { name: 'Blue', className: 'bg-gradient-to-br from-blue-700 to-indigo-800' },
        ],
        straps: ['Steel Bracelet', 'Leather', 'NATO'],
        specs: {
          movement: 'GMT Automatic',
          powerReserve: '42 hours',
          case: '316L Stainless Steel, 42mm',
          crystal: 'Sapphire with AR coating',
          waterResistance: '10 ATM (100m)',
          lume: 'Swiss Super‑LumiNova',
          thickness: '12mm',
          lugWidth: '20mm',
          model: 'CX-GMT',
          included: 'Presentation box, warranty card, polishing cloth',
        },
        images: [
          'https://images.unsplash.com/photo-1511385348-a52b4a160dc2?q=80&w=1600&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1594576662863-4d4d8b4b8b3b?q=80&w=1600&auto=format&fit=crop',
        ],
        features: [
          { title: 'GMT Function', description: 'Track two time zones simultaneously' },
          { title: 'Automatic Movement', description: 'Self-winding precision' },
          { title: 'Sapphire Crystal', description: 'Superior scratch resistance' },
        ],
      },

      // From NewArrivals.tsx - Product Card 3 (Accessory)
      {
        name: 'Monaco Leather Bracelet',
        slug: 'monaco-leather-bracelet',
        description:
          'Premium leather bracelet with elegant design. Perfect accessory to complement your timepiece collection.',
        price: 89,
        originalPrice: 129,
        rating: 4.6,
        reviewCount: 24,
        colors: [
          { name: 'Brown Leather', className: 'bg-gradient-to-br from-amber-700 to-amber-900' },
          { name: 'Black Leather', className: 'bg-gradient-to-br from-neutral-700 to-neutral-900' },
        ],
        straps: ['N/A'],
        specs: {
          movement: 'N/A',
          powerReserve: 'N/A',
          case: 'Premium Italian Leather',
          crystal: 'N/A',
          waterResistance: 'N/A',
          lume: 'N/A',
          thickness: '8mm',
          lugWidth: 'N/A',
          model: 'MLB-01',
          included: 'Gift box, care instructions',
        },
        images: [
          'https://images.unsplash.com/photo-1505576633757-0ac1084af824?q=80&w=1600&auto=format&fit=crop',
        ],
        features: [
          { title: 'Italian Leather', description: 'Premium quality craftsmanship' },
          { title: 'Adjustable Size', description: 'Fits most wrist sizes' },
          { title: 'Bundle & Save', description: 'Special pricing when bought with watches' },
        ],
      },

      // From NewArrivals.tsx - Product Card 4 (Perfume)
      {
        name: 'Noir Essence — EDT 100ml',
        slug: 'noir-essence-edt-100ml',
        description:
          'Sophisticated eau de toilette with woody and spicy notes. Long-lasting fragrance for the modern gentleman.',
        price: 119,
        originalPrice: 159,
        rating: 4.9,
        reviewCount: 67,
        colors: [
          { name: 'Classic Black', className: 'bg-gradient-to-br from-neutral-800 to-black' },
        ],
        straps: ['N/A'],
        specs: {
          movement: 'N/A',
          powerReserve: 'N/A',
          case: '100ml Glass Bottle',
          crystal: 'N/A',
          waterResistance: 'N/A',
          lume: 'N/A',
          thickness: 'N/A',
          lugWidth: 'N/A',
          model: 'NE-EDT-100',
          included: 'Premium gift box, atomizer',
        },
        images: [
          'https://images.unsplash.com/photo-1511405946472-a37e3b5ccd47?q=80&w=1600&auto=format&fit=crop',
        ],
        features: [
          { title: 'Long-Lasting', description: '8-10 hour wear time' },
          { title: 'Premium Ingredients', description: 'Carefully curated fragrance notes' },
          { title: 'Gift Ready', description: 'Comes in elegant packaging' },
        ],
      },

      // From BestSellers.tsx - Product 1
      {
        name: 'ChronoX GMT — Dual Time',
        slug: 'chronox-gmt-dual-time',
        description:
          'Professional GMT watch with dual time zone display. Perfect for international travelers and aviation enthusiasts.',
        price: 729,
        originalPrice: 849,
        rating: 4.8,
        reviewCount: 15,
        colors: [
          { name: 'Black Steel', className: 'bg-gradient-to-br from-neutral-700 to-neutral-900' },
          { name: 'Blue', className: 'bg-gradient-to-br from-blue-700 to-indigo-800' },
        ],
        straps: ['Steel Bracelet', 'Leather', 'NATO'],
        specs: {
          movement: 'GMT Automatic',
          powerReserve: '42 hours',
          case: '316L Stainless Steel, 42mm',
          crystal: 'Sapphire with AR coating',
          waterResistance: '10 ATM (100m)',
          lume: 'Swiss Super‑LumiNova BGW9',
          thickness: '12.5mm',
          lugWidth: '20mm',
          model: 'CX-GMT-DT',
          included: 'Presentation box, warranty card, travel case',
        },
        images: [
          'https://images.unsplash.com/photo-1511385348-a52b4a160dc2?q=80&w=1965&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1600&auto=format&fit=crop',
        ],
        features: [
          { title: 'GMT Complication', description: 'Track home and local time' },
          { title: 'Automatic Movement', description: 'Swiss-inspired precision' },
          { title: 'Travel Ready', description: 'Includes protective travel case' },
        ],
      },

      // From BestSellers.tsx - Product 2
      {
        name: 'ChronoX Diver — 200M',
        slug: 'chronox-diver-200m',
        description:
          'Professional dive watch with 200M water resistance. Built for underwater adventures with unidirectional bezel.',
        price: 699,
        originalPrice: 849,
        rating: 4.9,
        reviewCount: 22,
        colors: [
          { name: 'Black', className: 'bg-gradient-to-br from-neutral-700 to-neutral-900' },
          { name: 'Blue', className: 'bg-gradient-to-br from-blue-700 to-indigo-800' },
        ],
        straps: ['Steel Bracelet', 'Rubber', 'NATO'],
        specs: {
          movement: 'Automatic',
          powerReserve: '40 hours',
          case: '316L Stainless Steel, 42mm',
          crystal: 'Sapphire with AR coating',
          waterResistance: '20 ATM (200m)',
          lume: 'Swiss Super‑LumiNova BGW9',
          thickness: '13mm',
          lugWidth: '22mm',
          model: 'CX-DIVE-200',
          included: 'Presentation box, warranty card, dive log book',
        },
        images: [
          'https://images.unsplash.com/photo-1642615835477-d303d7dc9ee9?w=1080&q=80',
          'https://images.unsplash.com/photo-1548181207-7c64e4085d99?q=80&w=1600&auto=format&fit=crop',
        ],
        features: [
          { title: '200M Water Resistant', description: 'Professional dive rating' },
          { title: 'Unidirectional Bezel', description: 'Safety timing for dives' },
          { title: 'Super Lume', description: 'Excellent visibility underwater' },
        ],
      },
    ]

    const addedProducts = []
    const skippedProducts = []

    for (const product of products) {
      if (existingSlugs.has(product.slug)) {
        skippedProducts.push(product.slug)
        continue
      }

      const productId = await ctx.db.insert('products', product)
      addedProducts.push({ slug: product.slug, id: productId })
    }

    return {
      success: true,
      added: addedProducts.length,
      skipped: skippedProducts.length,
      addedProducts,
      skippedProducts,
      message: `Migration complete: ${addedProducts.length} products added, ${skippedProducts.length} skipped (already exist)`,
    }
  },
})
