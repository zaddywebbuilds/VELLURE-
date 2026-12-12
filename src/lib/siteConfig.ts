// ============================================================
// VELLURE SITE CONFIGURATION
// Update this file to change all editable content on the site.
// A non-technical brand owner can update prices, contact info,
// product details, testimonials, and policies here.
// ============================================================

export const siteConfig = {
  brand: {
    name: "VELLURE",
    tagline: "The Softer Side of Desire.",
    description:
      "Discover Vellure, a colorful intimate-wellness collection featuring Plushé and Silk Drip. Explore product details and shop with confidence.",
    url: "https://vellure.ng",
    ogImage: "/images/og-image.jpg",
  },

  contact: {
    whatsapp: "+234XXXXXXXXXX", // REPLACE with actual WhatsApp number
    whatsappDisplay: "+234 XXX XXX XXXX",
    instagram: "https://instagram.com/vellure.ng", // REPLACE
    instagramHandle: "@vellure.ng",
    email: "hello@vellure.ng", // REPLACE
    address: "[Business address pending]",
  },

  announcement: {
    text: "Welcome to Vellure. Your little world of intimate luxury.",
    link: null as string | null,
    visible: true,
  },

  products: {
    plushe: {
      name: "PLUSHÉ",
      tagline: "Softness, Reimagined.",
      format: "Oral syrup",
      volume: "[VERIFY]",
      price: "[PRICE]",
      priceNumeric: null as number | null,
      ingredients: "[VERIFY: Full ingredient list pending]",
      intendedUse: "[VERIFY: Approved intended use pending]",
      dosage: "[VERIFY: Dosage directions pending]",
      registration: "[VERIFY: NAFDAC registration details pending]",
      warnings: "[VERIFY: Warnings and contraindications pending]",
      allergens: "[VERIFY: Allergen information pending]",
      suitability: "[VERIFY: Suitability information pending]",
      flavor: "[VERIFY]",
      expiry: "[VERIFY]",
      storage: "[VERIFY]",
      image: "/images/plushe-product.jpg",
      description:
        "Meet Plushé, the pink-hearted member of the Vellure collection. Sweet in personality, vibrant in presentation, and designed around the idea of treating your personal rituals with a little more care.",
      whatsappMessage:
        "Hi Vellure! I’m interested in Plushé. Could you share the ingredients, price, directions and delivery details?",
    },
    silkDrip: {
      name: "SILK DRIP",
      tagline: "Let Intimacy Flow.",
      format: "Oral syrup",
      volume: "[VERIFY: approximately 60 mL, confirm before publishing]",
      price: "[PRICE]",
      priceNumeric: null as number | null,
      ingredients: "[VERIFY: Full ingredient list pending]",
      intendedUse: "[VERIFY: Approved intended use pending]",
      dosage: "[VERIFY: Dosage directions pending]",
      registration: "[VERIFY: NAFDAC registration details pending]",
      warnings: "[VERIFY: Warnings and contraindications pending]",
      allergens: "[VERIFY: Allergen information pending]",
      suitability: "[VERIFY: Suitability information pending]",
      flavor: "[VERIFY]",
      expiry: "[VERIFY]",
      storage: "[VERIFY]",
      image: "/images/silkdrip-product.jpg",
      description:
        "Meet Silk Drip, the bold and mysterious member of the Vellure collection. With its expressive purple identity and glossy finish, it’s designed to bring a little beauty to the conversation around intimate wellness.",
      whatsappMessage:
        "Hi Vellure! I’m interested in Silk Drip. Could you share the ingredients, price, directions and delivery details?",
    },
    bundle: {
      name: "THE VELLURE DUO",
      price: "[PRICE]",
      priceNumeric: null as number | null,
      savings: "[VERIFY: Confirm bundle savings]",
      whatsappMessage:
        "Hi Vellure! I’d like to order the Vellure Duo (Plushé + Silk Drip). Could you share the bundle price, ingredients and delivery details?",
    },
  },

  delivery: {
    areas: "[VERIFY: Delivery regions pending]",
    timeframe: "[VERIFY: Delivery timeframe pending]",
    fee: "[VERIFY: Shipping fees pending]",
    discreet: "[VERIFY: Confirm discreet packaging is available]",
    cashOnDelivery: "[VERIFY: Confirm COD availability]",
  },

  payment: {
    methods: "[VERIFY: Payment methods pending]",
    gateway: null as string | null,
  },

  policies: {
    refund: "[VERIFY: Refund/return policy pending]",
    privacy: "[VERIFY: Privacy policy pending]",
    terms: "[VERIFY: Terms and conditions pending]",
  },

  testimonials: [] as Array<{
    name: string;
    location?: string;
    text: string;
    product: "plushe" | "silkdrip" | "both";
    rating?: number;
    verified: boolean;
  }>,
  // Testimonials are hidden when this array is empty.
  // Add verified customer testimonials in this format:
  // { name: "Amara", location: "Lagos", text: "...", product: "plushe", verified: true }

  legal: {
    businessName: "[VERIFY: Registered business name]",
    rcNumber: "[VERIFY: RC number pending]",
    nafdac: "[VERIFY: NAFDAC registration pending]",
  },
} as const;

export type Product = "plushe" | "silkDrip";
