import { mutation } from './_generated/server'

export const seedProducts = mutation({
  args: {},
  handler: async ctx => {
    // Insert the ChronoX Pro watch with exact same data from your components
    const chronoxPro = await ctx.db.insert('products', {
      name: 'ChronoX Pro — Automatic',
      description:
        'Precision-engineered timepiece with sapphire crystal, 10ATM water resistance, and Swiss automatic movement.',
      price: 649,
      originalPrice: 799,
      rating: 4.2,
      reviewCount: 128,
      colors: [
        { name: 'Black Steel', className: 'bg-gradient-to-br from-neutral-700 to-neutral-900' },
        { name: 'Silver', className: 'bg-gradient-to-br from-slate-200 to-slate-400' },
        { name: 'Midnight Blue', className: 'bg-gradient-to-br from-blue-700 to-indigo-800' },
      ],
      straps: ['Steel Bracelet', 'Leather', 'Rubber', 'NATO'],
      specs: {
        movement: 'Swiss Automatic (Sellita SW200‑1)',
        powerReserve: '38 hours',
        case: '316L Stainless Steel, 40mm',
        crystal: 'Sapphire with AR coating',
        waterResistance: '10 ATM (100m)',
        lume: 'Swiss Super‑LumiNova BGW9',
        thickness: '11.2mm',
        lugWidth: '20mm',
        model: 'CX‑P01',
        included: 'Presentation box, warranty card, polishing cloth, extra spring bars',
      },
      images: [
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1594534475808-b18fc33b045e?q=80&w=1600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1548181207-7c64e4085d99?q=80&w=1600&auto=format&fit=crop',
      ],
      features: [
        {
          title: '2-year international warranty',
          description: 'Full coverage worldwide',
        },
        {
          title: 'Free 30-day returns & express shipping',
          description: 'Fast and secure delivery',
        },
        {
          title: 'Secure checkout via SSL encryption',
          description: 'Your data is protected',
        },
      ],
    })

    return { productId: chronoxPro }
  },
})

export const seedReviews = mutation({
  args: {},
  handler: async ctx => {
    // Get the first product (ChronoX Pro)
    const products = await ctx.db.query('products').collect()
    if (products.length === 0) {
      throw new Error('No products found. Please run seedProducts first.')
    }

    const productId = products[0]._id

    const reviewsData = [
      {
        productId,
        name: 'Jordan S.',
        avatar:
          'https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=160&q=80&auto=format&fit=crop',
        rating: 5,
        timeAgo: '3 weeks ago',
        verified: true,
        text: 'Absolutely love the build quality. The dial catches light beautifully and the accuracy is within +5s/day after a week of wear. The bracelet has zero rattle and the clasp feels secure.',
        purchase: 'Black Steel • Steel Bracelet • Wrist 7.0"',
        images: [
          'https://images.unsplash.com/photo-1621619856624-42fd193a0661?w=1080&q=80',
          'https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=800&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1526045612212-70caf35c14df?q=80&w=800&auto=format&fit=crop',
        ],
        helpfulCount: 23,
        createdAt: Date.now() - 21 * 24 * 60 * 60 * 1000, // 3 weeks ago
        hasPhotos: true,
      },
      {
        productId,
        name: 'Amelia L.',
        avatar:
          'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=160&q=80&auto=format&fit=crop',
        rating: 4,
        timeAgo: '1 month ago',
        verified: true,
        text: 'Fantastic strap options. Swapping to leather gives it a dressy look, while the bracelet feels solid and comfortable. Lost one point because I wish the clasp had micro‑adjusts.',
        purchase: 'Midnight Blue • Leather',
        images: [],
        helpfulCount: 11,
        createdAt: Date.now() - 30 * 24 * 60 * 60 * 1000, // 1 month ago
        hasPhotos: false,
      },
      {
        productId,
        name: 'Marcus T.',
        avatar:
          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&q=80&auto=format&fit=crop',
        rating: 5,
        timeAgo: '2 weeks ago',
        verified: true,
        text: 'Exceeded expectations! The automatic movement is incredibly smooth and the power reserve easily lasts through the weekend. The sapphire crystal is flawless.',
        purchase: 'Silver • Steel Bracelet • Wrist 6.5"',
        images: [
          'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=800&q=80&auto=format&fit=crop',
        ],
        helpfulCount: 18,
        createdAt: Date.now() - 14 * 24 * 60 * 60 * 1000, // 2 weeks ago
        hasPhotos: true,
      },
      {
        productId,
        name: 'Sarah K.',
        avatar:
          'https://images.unsplash.com/photo-1494790108755-2616b332c371?w=160&q=80&auto=format&fit=crop',
        rating: 5,
        timeAgo: '5 days ago',
        verified: true,
        text: "Perfect gift for my husband! He's worn it every day since receiving it. The weight feels substantial without being heavy. Customer service was also excellent.",
        purchase: 'Black Steel • Rubber • Wrist 7.5"',
        images: [],
        helpfulCount: 7,
        createdAt: Date.now() - 5 * 24 * 60 * 60 * 1000, // 5 days ago
        hasPhotos: false,
      },
      {
        productId,
        name: 'David R.',
        avatar:
          'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=160&q=80&auto=format&fit=crop',
        rating: 4,
        timeAgo: '1 week ago',
        verified: true,
        text: 'Great value for money. The Swiss movement is reliable and I love the multiple strap options. Only minor complaint is the lume could be brighter.',
        purchase: 'Midnight Blue • NATO • Wrist 7.0"',
        images: [
          'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1565440962783-f87efdea99fd?w=800&q=80&auto=format&fit=crop',
        ],
        helpfulCount: 15,
        createdAt: Date.now() - 7 * 24 * 60 * 60 * 1000, // 1 week ago
        hasPhotos: true,
      },
      {
        productId,
        name: 'Lisa M.',
        avatar:
          'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=160&q=80&auto=format&fit=crop',
        rating: 5,
        timeAgo: '3 days ago',
        verified: true,
        text: 'Stunning watch! The attention to detail is remarkable. The case finishing is perfect and the dial has beautiful depth. Highly recommend!',
        purchase: 'Silver • Leather • Wrist 6.0"',
        images: [
          'https://images.unsplash.com/photo-1509048191080-d2e2678e58d7?w=800&q=80&auto=format&fit=crop',
        ],
        helpfulCount: 9,
        createdAt: Date.now() - 3 * 24 * 60 * 60 * 1000, // 3 days ago
        hasPhotos: true,
      },
      {
        productId,
        name: 'Michael B.',
        avatar:
          'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=160&q=80&auto=format&fit=crop',
        rating: 4,
        timeAgo: '2 months ago',
        verified: true,
        text: 'Solid construction and excellent accuracy. The presentation box is really nice too. Would have liked a quick-release system for the straps.',
        purchase: 'Black Steel • Steel Bracelet • Wrist 8.0"',
        images: [],
        helpfulCount: 12,
        createdAt: Date.now() - 60 * 24 * 60 * 60 * 1000, // 2 months ago
        hasPhotos: false,
      },
      {
        productId,
        name: 'Emma W.',
        avatar:
          'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=160&q=80&auto=format&fit=crop',
        rating: 5,
        timeAgo: '1 day ago',
        verified: true,
        text: 'Love everything about this watch! The automatic movement is mesmerizing to watch through the case back. Fits perfectly and feels premium.',
        purchase: 'Midnight Blue • Steel Bracelet • Wrist 6.5"',
        images: [
          'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=800&q=80&auto=format&fit=crop',
          'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80&auto=format&fit=crop',
        ],
        helpfulCount: 3,
        createdAt: Date.now() - 1 * 24 * 60 * 60 * 1000, // 1 day ago
        hasPhotos: true,
      },
    ]

    const insertedReviews = []
    for (const reviewData of reviewsData) {
      const reviewId = await ctx.db.insert('reviews', reviewData)
      insertedReviews.push(reviewId)
    }

    return { insertedCount: insertedReviews.length, reviewIds: insertedReviews }
  },
})
