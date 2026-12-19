// ============================================================
// VELLURE SITE CONFIGURATION
// Update this file to change all editable content on the site.
// Prices, contact details and product copy all live here.
//
// Fields set to null are simply not rendered. They are the facts
// the business has not supplied yet (ingredients, dosage, NAFDAC
// registration and so on). Leave them null rather than guessing:
// nothing here may be invented. See DEVELOPER-CHECKLIST.md.
// ============================================================

export type ProductDetail = {
  label: string;
  value: string | null;
};

export type VellureProduct = {
  key: "plushe" | "silkDrip";
  name: string;
  tagline: string;
  format: string;
  /** Founder-provided positioning, not an established clinical effect. */
  positioning: string;
  description: string;
  differentiator: string;
  details: ProductDetail[];
};

// The one number to change if the business WhatsApp line changes.
const WHATSAPP_NUMBER = "+234XXXXXXXXXX"; // REPLACE with the real Vellure number

// Vellure sells one thing: the set containing both products. There is no
// single-product price, so none is shown anywhere on the site.
const SET_PRICE = 25000;

export const siteConfig = {
  brand: {
    name: "VELLURE",
    tagline: "Intimate wellness, clearly explained.",
    description:
      "Vellure makes Plushé and Silk Drip, two oral syrups for Nigerian women who want straight answers about intimate wellness. Order on this page.",
    url: "https://vellure.ng",
  },

  contact: {
    whatsapp: WHATSAPP_NUMBER,
    whatsappDisplay: "+234 XXX XXX XXXX",
    instagram: "https://instagram.com/vellure.ng",
    instagramHandle: "@vellure.ng",
    email: "hello@vellure.ng",
    // Business registration details. Leave empty until supplied.
    businessName: "" as string,
    businessAddress: "" as string,
    businessPhone: "" as string,
  },

  announcement: {
    text: "Plushé and Silk Drip now available. Order below for delivery across Nigeria.",
    link: null as string | null,
    visible: true,
  },

  pricing: {
    setPrice: SET_PRICE,
    currency: "₦",
  },

  products: {
    plushe: {
      key: "plushe",
      name: "PLUSHÉ",
      tagline: "For softness and closeness.",
      format: "Oral syrup, taken by mouth",
      positioning:
        "Plushé is the jar in the Vellure pair. The founder positions it around a soft, plush intimate experience and the theme of bonding with your partner.",
      description:
        "Plushé is a syrup you swallow. It is not a cream, a gel or anything you apply to your body. Vellure offers it for women who want to feel more at ease and more connected during intimate moments.",
      differentiator:
        "Choose Plushé if what you are drawn to is softness and closeness with your partner.",
      details: [
        { label: "Format", value: "Oral syrup, taken by mouth" },
        { label: "How it is used", value: "Swallowed. Not applied to the body." },
        { label: "Volume", value: null },
        { label: "Ingredients", value: null },
        { label: "Directions and dosage", value: null },
        { label: "NAFDAC registration", value: null },
        { label: "Warnings", value: null },
      ],
    } satisfies VellureProduct,

    silkDrip: {
      key: "silkDrip",
      name: "SILK DRIP",
      tagline: "For natural moisture and comfort.",
      format: "Oral syrup, taken by mouth",
      positioning:
        "Silk Drip is the bottle in the Vellure pair. The founder positions it around natural moisture, intimate comfort and the theme of sensual flow.",
      description:
        "Silk Drip is a syrup you swallow. It is not a lubricant and it is not applied to your body. Vellure offers it for women whose interest is comfort and natural moisture.",
      differentiator:
        "Choose Silk Drip if what you are drawn to is comfort and natural moisture.",
      details: [
        { label: "Format", value: "Oral syrup, taken by mouth" },
        { label: "How it is used", value: "Swallowed. Not applied to the body." },
        { label: "Volume", value: null },
        { label: "Ingredients", value: null },
        { label: "Directions and dosage", value: null },
        { label: "NAFDAC registration", value: null },
        { label: "Warnings", value: null },
      ],
    } satisfies VellureProduct,

    set: {
      name: "THE VELLURE SET",
      price: SET_PRICE,
      contents: "One Plushé jar and one Silk Drip bottle",
      description:
        "Plushé and Silk Drip come together as one set. They are packaged as a pair for convenience, not as a combined course. Taking both is not advised unless a pharmacist or doctor who knows your health has told you it is suitable for you.",
      // If set, this replaces the standard taking-both advice paragraph above.
      // Supply the text when the business has reviewed it with a pharmacist.
      setAdviceNote: "" as string,
    },
  },

  delivery: {
    // Nothing here is invented. The fee is quoted per order when we call.
    areas: "Nationwide delivery across Nigeria",
    feeNote: "Delivery fee is confirmed with you by phone before you pay.",
    packaging:
      "Orders are sent in plain, unmarked packaging with no product names on the outside.",
    timeframe: null as string | null,
    // e.g. "Lagos ₦2,000 • Other states ₦3,000". Leave empty to show the
    // default "Confirmed when we call" text in the order summary.
    deliveryRangeText: "" as string,
    // Set true when pay-on-delivery is available. Shows a badge near the
    // submit button and updates the "When do I pay?" FAQ answer.
    payOnDelivery: false,
  },

  // Regulatory and product facts. Leave empty until the business supplies them.
  // Nothing on the site may be invented.
  compliance: {
    nafdacNumber: "" as string,
    ingredients: "" as string,
    dosageText: "" as string,
  },

  order: {
    heading: "Place your order",
    subheading:
      "Fill in your details and we will call you to confirm your total and arrange delivery.",
    // The order form opens WhatsApp with this at the top of the message.
    messageTitle: "NEW VELLURE ORDER",
  },

  // Every submitted order is copied to a Google Form, so an order is recorded
  // even if the customer never presses send in WhatsApp. Turn email alerts on
  // in the Form: Responses tab, three-dot menu, "Get email notifications".
  // See DEVELOPER-CHECKLIST.md for how to fill this in.
  orderCapture: {
    // The form's POST endpoint, ending /formResponse. null disables capture.
    formUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLScLFbTuXtuG0Fa0yCG8Kzgru0bhhvyCdW5WMsnuDok6B8hF6Q/formResponse",
    // Entry ids read from the live form. Every question except the bus stop
    // is required there, so each of these must always be sent a value or
    // Google rejects the whole submission.
    fields: {
      fullName: "entry.530391632",
      phone: "entry.322672008",
      state: "entry.770613411",
      lga: "entry.1980747320",
      landmark: "entry.581868222",
      quantity: "entry.819093754",
    },
  },

  testimonials: [] as Array<{
    name: string;
    location?: string;
    text: string;
    photo?: string;
  }>,
  // Hidden while empty. Only add real, verified customer feedback.
};

export const products: VellureProduct[] = [
  siteConfig.products.plushe,
  siteConfig.products.silkDrip,
];
