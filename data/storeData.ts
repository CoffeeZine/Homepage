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
  currencySymbol: "$",
  supportEmail: "support@soscompany.com",
};

export const ANNOUNCEMENTS = [
  "Free standard shipping on orders over $100 — Fast nationwide dispatch",
  "New Arrivals: Plant-Forward Proteins & Mineral Care — Save 15% on bundles",
  "Lab-tested formulas • Clean ingredients • 30-day satisfaction guarantee",
];

export const COLLECTIONS: StoreCollection[] = [
  {
    id: "col-sports",
    slug: "sports-nutrition",
    title: "Sports Nutrition",
    subtitle: "Clean whey, plant proteins, creatine & hydration",
    itemCount: 42,
    accentBg: "bg-[#EEF4F0]",
    accentText: "text-[#1B5E3F]",
    iconType: "protein",
  },
  {
    id: "col-vitamins",
    slug: "daily-vitamins",
    title: "Daily Vitamins",
    subtitle: "Targeted immunity, focus & metabolic support",
    itemCount: 38,
    accentBg: "bg-[#FDF1EC]",
    accentText: "text-[#C85A32]",
    iconType: "vitamins",
  },
  {
    id: "col-care",
    slug: "eco-personal-care",
    title: "Eco Personal Care",
    subtitle: "Zero-waste oral care & reef-safe mineral SPF",
    itemCount: 24,
    accentBg: "bg-[#EFF5FA]",
    accentText: "text-[#1E4E79]",
    iconType: "care",
  },
  {
    id: "col-bath",
    slug: "bath-recovery",
    title: "Bath & Recovery",
    subtitle: "Mineral soaks, botanical bars & soothing balms",
    itemCount: 19,
    accentBg: "bg-[#F5F1FA]",
    accentText: "text-[#5B3A82]",
    iconType: "bath",
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: "prod-1",
    slug: "natural-grass-fed-whey",
    name: "100% Natural Whey Protein Isolate",
    brand: "SOS Pure",
    category: "Sports Nutrition",
    categorySlug: "sports-nutrition",
    price: 54.99,
    compareAtPrice: 64.99,
    rating: 4.9,
    reviewCount: 184,
    badge: "Best Seller",
    shortDescription: "27g clean protein per scoop with zero artificial sweeteners.",
    description:
      "Cold-filtered whey protein isolate sourced for easy digestion and rapid post-workout recovery. Sweetened naturally with organic stevia leaf and real vanilla or cacao.",
    variants: ["Vanilla Bean · 900g", "Dutch Cocoa · 900g", "Unflavored · 900g"],
    highlights: ["27g Protein / Serving", "Zero Artificial Flavors", "Gluten-Free"],
    packagingType: "tub",
    accentColor: "#1B5E3F",
    surfaceColor: "#EEF4F0",
  },
  {
    id: "prod-2",
    slug: "micronized-creatine-monohydrate",
    name: "Micronized Creatine Monohydrate",
    brand: "SOS Performance",
    category: "Sports Nutrition",
    categorySlug: "sports-nutrition",
    price: 32.99,
    rating: 4.8,
    reviewCount: 129,
    badge: "Best Seller",
    shortDescription: "Ultra-pure 5g micronized creatine for strength & cellular energy.",
    description:
      "Pharmaceutical-grade micronized creatine monohydrate that dissolves effortlessly in water or smoothies with no grit or fillers.",
    variants: ["Unflavored · 500g", "Unflavored · 300g"],
    highlights: ["5g Pure Creatine", "Vegan Friendly", "Third-Party Tested"],
    packagingType: "tub",
    accentColor: "#13462E",
    surfaceColor: "#EAF2EE",
  },
  {
    id: "prod-3",
    slug: "plant-clear-electrolyte-bcaa",
    name: "HydraVive BCAA + Electrolyte Matrix",
    brand: "SOS Pure",
    category: "Sports Nutrition",
    categorySlug: "sports-nutrition",
    price: 39.99,
    compareAtPrice: 46.99,
    rating: 4.7,
    reviewCount: 76,
    badge: "Save 15%",
    shortDescription: "2:1:1 fermented BCAAs paired with sea-mineral electrolytes.",
    description:
      "Refreshing intra-workout hydration blend crafted with fermented plant amino acids, magnesium, potassium, and real fruit extracts.",
    variants: ["Maple Citrus · 360g", "Wild Berry · 360g"],
    highlights: ["5g Fermented BCAAs", "Zero Sugar", "Clean Hydration"],
    packagingType: "pouch",
    accentColor: "#C85A32",
    surfaceColor: "#FDF1EC",
  },
  {
    id: "prod-4",
    slug: "active-b-complex-capsules",
    name: "Bio-Active B-Complex Daily Energy",
    brand: "VitalRoot",
    category: "Daily Vitamins",
    categorySlug: "daily-vitamins",
    price: 28.5,
    rating: 4.9,
    reviewCount: 93,
    badge: "New",
    shortDescription: "Methylated B vitamins for steady daily focus and metabolism.",
    description:
      "Formulated with bioavailable methylated B12 and folate so your body absorbs nutrients efficiently without jittery caffeine crashes.",
    variants: ["60 Veg Caps", "120 Veg Caps"],
    highlights: ["Methylated Forms", "Non-GMO", "60-Day Supply"],
    packagingType: "bottle",
    accentColor: "#C85A32",
    surfaceColor: "#FDF1EC",
  },
  {
    id: "prod-5",
    slug: "berberine-metabolic-balance",
    name: "Berberine + Ceylon Cinnamon",
    brand: "VitalRoot",
    category: "Daily Vitamins",
    categorySlug: "daily-vitamins",
    price: 36.0,
    compareAtPrice: 42.0,
    rating: 4.8,
    reviewCount: 64,
    shortDescription: "Standardized botanical extract supporting metabolic wellness.",
    description:
      "High-potency barberry root berberine paired with organic Ceylon cinnamon for balanced daily metabolic and digestive support.",
    variants: ["60 Veg Caps", "90 Veg Caps"],
    highlights: ["500mg Standardized", "Organic Cinnamon", "Vegan Capsules"],
    packagingType: "bottle",
    accentColor: "#9E4726",
    surfaceColor: "#FBF3EE",
  },
  {
    id: "prod-6",
    slug: "d3-k2-daily-immunity",
    name: "Vitamin D3 + K2 Botanical Drops",
    brand: "Northern Leaf",
    category: "Daily Vitamins",
    categorySlug: "daily-vitamins",
    price: 24.99,
    rating: 4.9,
    reviewCount: 142,
    badge: "Best Seller",
    shortDescription: "Organic MCT oil suspension for bone and immune resilience.",
    description:
      "Synergistic 1000 IU Vitamin D3 and MK-7 Vitamin K2 in cold-pressed organic coconut MCT oil for optimal absorption year-round.",
    variants: ["30 mL Dropper", "60 mL Family Size"],
    highlights: ["MCT Base", "300+ Servings", "Clean Label"],
    packagingType: "bottle",
    accentColor: "#1B5E3F",
    surfaceColor: "#EEF4F0",
  },
  {
    id: "prod-7",
    slug: "mineral-toothpaste-tablets",
    name: "Nano-Hydroxyapatite Toothpaste Tabs",
    brand: "EcoMint",
    category: "Eco Personal Care",
    categorySlug: "eco-personal-care",
    price: 18.99,
    rating: 4.8,
    reviewCount: 112,
    badge: "Eco Pick",
    shortDescription: "Plastic-free enamel-strengthening mint tablets in refill jar.",
    description:
      "Chew, brush, and smile cleanly. Formulated with gentle mineral hydroxyapatite and peppermint oil in a reusable glass apothecary jar.",
    variants: ["Peppermint · 120 Tabs", "Spearmint · 120 Tabs"],
    highlights: ["Plastic-Free Jar", "Travel Ready", "SLS-Free"],
    packagingType: "jar",
    accentColor: "#1E4E79",
    surfaceColor: "#EFF5FA",
  },
  {
    id: "prod-8",
    slug: "mineral-daily-sunscreen-spf30",
    name: "Sheer Mineral Face & Body SPF 30",
    brand: "EcoMint",
    category: "Eco Personal Care",
    categorySlug: "eco-personal-care",
    price: 29.99,
    rating: 4.7,
    reviewCount: 58,
    badge: "Eco Pick",
    shortDescription: "Reef-safe non-nano zinc oxide with botanical hydration.",
    description:
      "Lightweight mineral sun protection infused with soothing chamomile and squalane that blends transparently without heavy white cast.",
    variants: ["Unscented · 90 mL", "Light Tint · 90 mL"],
    highlights: ["Non-Nano Zinc", "Reef Safe", "Fragrance-Free"],
    packagingType: "pouch",
    accentColor: "#25638B",
    surfaceColor: "#EFF5FA",
  },
  {
    id: "prod-9",
    slug: "eucalyptus-magnesium-bath-soak",
    name: "Eucalyptus & Cedar Recovery Bath Soak",
    brand: "Ashbury Bloom",
    category: "Bath & Recovery",
    categorySlug: "bath-recovery",
    price: 22.0,
    rating: 4.9,
    reviewCount: 87,
    badge: "New",
    shortDescription: "Dead Sea magnesium flakes with pure steam-distilled oils.",
    description:
      "Unwind sore muscles after training or long workdays with mineral-rich magnesium chloride flakes, Pacific sea salt, and crisp cedarwood.",
    variants: ["Eucalyptus Cedar · 500g", "Lavender Oat · 500g"],
    highlights: ["Pure Magnesium", "Essential Oils", "Cruelty-Free"],
    packagingType: "pouch",
    accentColor: "#5B3A82",
    surfaceColor: "#F5F1FA",
  },
  {
    id: "prod-10",
    slug: "botanical-oat-shea-soap-bar",
    name: "Cold-Process Botanical Soap Trio",
    brand: "Ashbury Bloom",
    category: "Bath & Recovery",
    categorySlug: "bath-recovery",
    price: 26.5,
    compareAtPrice: 31.0,
    rating: 4.8,
    reviewCount: 71,
    badge: "Save 15%",
    shortDescription: "Small-batch shea butter and colloidal oat cleansing bars.",
    description:
      "Hand-poured in small batches using organic shea butter, olive oil, and calming botanical clays for rich, moisture-locking lather.",
    variants: ["Forest & Clay Trio", "Citrus & Oat Trio"],
    highlights: ["Small Batch", "100% Plant Oils", "Compostable Wrap"],
    packagingType: "bar",
    accentColor: "#5B3A82",
    surfaceColor: "#F5F1FA",
  },
];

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
    description: "Bioavailable nutrients and botanicals with zero unnecessary fillers.",
    icon: "leaf",
  },
  {
    title: "30-Day Guarantee",
    description: "Shop with confidence with hassle-free returns and real support.",
    icon: "heart",
  },
];

export const BRAND_VALUES = [
  {
    title: "Clean, Transparent Sourcing",
    detail: "Full ingredient disclosure with zero proprietary blends or hidden dyes.",
  },
  {
    title: "Eco-Minded Packaging",
    detail: "Prioritizing refillable jars, recyclable pouches, and plastic-light care.",
  },
  {
    title: "Community-First Wellness",
    detail: "Built for everyday movers, busy families, and dedicated athletes alike.",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "rev-1",
    author: "Claire M.",
    location: "Toronto, ON",
    productName: "100% Natural Whey Protein Isolate",
    rating: 5,
    quote:
      "Finally a whey isolate that mixes smoothly in cold water and doesn't taste overly sweet. My daily post-run staple.",
    verified: true,
  },
  {
    id: "rev-2",
    author: "Devon K.",
    location: "Vancouver, BC",
    productName: "Nano-Hydroxyapatite Toothpaste Tabs",
    rating: 5,
    quote:
      "Love the glass refill jar and how clean my teeth feel. Easy to pack for weekend trips too.",
    verified: true,
  },
  {
    id: "rev-3",
    author: "Samira R.",
    location: "Montreal, QC",
    productName: "Eucalyptus & Cedar Recovery Bath Soak",
    rating: 5,
    quote:
      "The eucalyptus scent is incredible without feeling synthetic. Fast shipping and thoughtful packaging.",
    verified: true,
  },
];
