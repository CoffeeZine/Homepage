import seedCatalog from "./seedCatalog.json";

export interface StoreCollection {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  itemCount: number;
  accentBg: string;
  accentText: string;
  iconType: "protein" | "vitamins" | "care" | "bath";
  imagePath?: string;
  imageUrl?: string;
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  categorySlug: string;
  price: number;
  compareAtPrice?: number;
  rating: number;
  reviewCount: number;
  badge?: "Best Seller" | "New" | "Save 15%" | "Eco Pick";
  shortDescription: string;
  description: string;
  variants: string[];
  highlights: string[];
  packagingType: "tub" | "bottle" | "pouch" | "jar" | "bar";
  accentColor: string;
  surfaceColor: string;
  imagePath?: string;
  imageUrl?: string;
}

export interface TestimonialItem {
  id: string;
  author: string;
  location: string;
  productName: string;
  rating: number;
  quote: string;
  verified: boolean;
}

export const STORE_CONFIG = {
  brandName: "SOS Company",
  brandTagline: "Naturally Strong, Everyday Wellness",
  heroHeadline: "Clean, Effective Nutrition Meets Everyday Wellness",
  heroSubheadline:
    "Discover third-party tested supplements, plant-forward daily essentials, and eco-conscious self-care crafted to fuel an active, balanced lifestyle.",
  freeShippingThreshold: 100,
  standardShippingFee: 9.99,
  currencySymbol: "$",
  supportEmail: "support@soscompany.com",
};

export const ANNOUNCEMENTS = [
  "Free standard shipping on orders over $100 — Fast nationwide dispatch",
  "New Arrivals: Plant-Forward Proteins & Mineral Care — Save 15% on bundles",
  "Lab-tested formulas • Clean ingredients • 30-day satisfaction guarantee",
];

export const COLLECTIONS: StoreCollection[] =
  seedCatalog.collections as StoreCollection[];

export const PRODUCTS: ProductItem[] = seedCatalog.products as ProductItem[];

export const TRUST_ITEMS = [
  {
    title: "Third-Party Tested",
    description: "Every batch verified for purity, potency, and clean labels.",
    icon: "shield",
  },
  {
    title: "Free Shipping $100+",
    description: "Fast, tracked nationwide shipping straight to your door.",
    icon: "truck",
  },
  {
    title: "Nature-Backed Science",
    description:
      "Bioavailable nutrients and botanicals with zero unnecessary fillers.",
    icon: "leaf",
  },
  {
    title: "30-Day Guarantee",
    description:
      "Shop with confidence with hassle-free returns and real support.",
    icon: "heart",
  },
];

export const BRAND_VALUES = [
  {
    title: "Clean, Transparent Sourcing",
    detail:
      "Full ingredient disclosure with zero proprietary blends or hidden dyes.",
  },
  {
    title: "Eco-Minded Packaging",
    detail:
      "Prioritizing refillable jars, recyclable pouches, and plastic-light care.",
  },
  {
    title: "Community-First Wellness",
    detail:
      "Built for everyday movers, busy families, and dedicated athletes alike.",
  },
];

export const TESTIMONIALS: TestimonialItem[] =
  seedCatalog.reviews as TestimonialItem[];
