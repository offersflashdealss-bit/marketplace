import EnhancedLuxuryWatchProductPage from '@/components/pages/LuxuryWatchProductPage/EnhancedProductPage';

export default function EnhancedProductPageTest() {
  // Test data from schema - Rolex Submariner
  const productData = {
    watchName: "Submariner Date",
    brand: "Rolex",
    price: 13250,
    originalPrice: 14000,
    images: [
      {
        url: "https://images.unsplash.com/photo-1594576662926-b60a685e4bb4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        alt: "Rolex Submariner Date black dial front view"
      },
      {
        url: "https://images.unsplash.com/photo-1548171915-e79a380a2a4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        alt: "Rolex Submariner Date side profile"
      },
      {
        url: "https://images.unsplash.com/photo-1609081219090-a6d81d3085bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        alt: "Rolex Submariner Date caseback view"
      }
    ],
    inStock: true,
    stockQuantity: 3,
    description: "The Rolex Submariner Date is the archetypal divers' watch, equally suited to the ocean depths and urban sophistication. With its legendary water resistance and iconic design, it represents the perfect fusion of technical excellence and timeless style.",
    specifications: {
      movement: "Perpetual, mechanical, self-winding",
      caseMaterial: "Oystersteel", 
      caseSize: "41mm",
      dialColor: "Black",
      braceletMaterial: "Oystersteel",
      waterResistance: "300m / 1,000ft",
      functions: ["Hours", "Minutes", "Seconds", "Date"],
      warranty: "5 Years International"
    },
    brandStory: {
      founded: "1905",
      heritage: "Founded by Hans Wilsdorf in London, Rolex has become synonymous with precision, reliability, and prestige in the world of luxury timepieces.",
      philosophy: "Rolex is committed to excellence and the perpetual pursuit of perfection. Every Rolex watch is a testament to the brand's unwavering dedication to quality and innovation.",
      achievements: [
        "First wristwatch to receive Swiss Certificate of Chronometric Precision (1910)",
        "First waterproof wristwatch - the Oyster (1926)",
        "Accompanied Sir Edmund Hillary to Mount Everest summit (1953)",
        "Official timekeeper of Wimbledon Championships"
      ]
    },
    faqs: [
      {
        question: "Is this watch authentic?",
        answer: "Yes, all our Rolex watches come with official certification and authenticity guarantee. Each timepiece includes original box, papers, and manufacturer warranty."
      },
      {
        question: "What is the water resistance?",
        answer: "The Submariner Date is waterproof to 300 metres (1,000 feet), making it suitable for recreational diving and all water sports."
      },
      {
        question: "How often should I service my Rolex?",
        answer: "Rolex recommends servicing your timepiece approximately every 10 years, though this can vary depending on usage and environmental conditions."
      },
      {
        question: "Does this come with a warranty?",
        answer: "Yes, this Rolex Submariner comes with a 5-year international warranty covering manufacturing defects and movement functionality."
      },
      {
        question: "Can I return this watch if I'm not satisfied?",
        answer: "We offer a 30-day return policy for unworn timepieces in original condition with all accompanying documentation and packaging."
      }
    ],
    relatedProducts: [
      {
        id: "rolex-gmt-master",
        name: "GMT-Master II",
        brand: "Rolex",
        price: 15800,
        image: "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.9
      },
      {
        id: "rolex-daytona",
        name: "Cosmograph Daytona",
        brand: "Rolex",
        price: 28500,
        image: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 5.0
      },
      {
        id: "omega-speedmaster",
        name: "Speedmaster Professional",
        brand: "Omega",
        price: 6450,
        image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        rating: 4.8
      }
    ],
    reviews: {
      averageRating: 4.9,
      totalReviews: 247,
      distribution: {
        "5": 89,
        "4": 8,
        "3": 2,
        "2": 1,
        "1": 0
      }
    }
  };

  return <EnhancedLuxuryWatchProductPage {...productData} />;
}