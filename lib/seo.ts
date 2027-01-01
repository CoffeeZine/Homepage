import { ProductItem, STORE_CONFIG, StoreCollection } from "../data/storeData";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://coffeezine-homepage.vercel.app"
).replace(/\/+$/, "");

export const AUTHOR_PROFILE = {
  name: "Dr. Claire Bennett, RD",
  role: "Lead Formulator & Clinical Nutrition Editor",
  credentials: "Registered Dietitian (RD) · M.Sc. Nutritional Sciences",
  location: "Toronto, Canada",
  experience: "12+ years in sports nutrition & botanical formulation",
  bio: "Dr. Claire Bennett oversees ingredient sourcing, third-party lab testing verification, and evidence-based product guides at SOS Company. Every supplement and personal-care formula listed on our store is audited against transparent dosage standards and purity certificates.",
  specialties: [
    "Bioavailable Micronutrients",
    "Clean-Label Sports Nutrition",
    "Third-Party COA Verification",
    "Eco-Conscious Formulation",
  ],
  reviewedDate: "2027-01-01",
};

export interface BreadcrumbItem {
  name: string;
  href: string;
}

export function absoluteUrl(path: string): string {
  if (!path || path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "OnlineStore",
    name: STORE_CONFIG.brandName,
    url: SITE_URL,
    logo: absoluteUrl("/icon.svg"),
    description:
      "Clean, third-party tested nutritional supplements, daily vitamins, and eco-conscious personal care delivered directly to your door.",
    email: STORE_CONFIG.supportEmail,
    slogan: STORE_CONFIG.brandTagline,
    areaServed: ["CA", "US"],
    founder: {
      "@type": "Person",
      name: AUTHOR_PROFILE.name,
      jobTitle: AUTHOR_PROFILE.role,
    },
  };
}

export function buildWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: STORE_CONFIG.brandName,
    url: SITE_URL,
    description:
      "Clean nutrition, daily vitamins, and eco-conscious everyday wellness storefront.",
    publisher: {
      "@type": "Organization",
      name: STORE_CONFIG.brandName,
      url: SITE_URL,
    },
  };
}

export function buildAuthorSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: AUTHOR_PROFILE.name,
    jobTitle: AUTHOR_PROFILE.role,
    description: AUTHOR_PROFILE.bio,
    knowsAbout: AUTHOR_PROFILE.specialties,
    worksFor: {
      "@type": "Organization",
      name: STORE_CONFIG.brandName,
      url: SITE_URL,
    },
    homeLocation: {
      "@type": "Place",
      name: AUTHOR_PROFILE.location,
    },
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.href),
    })),
  };
}

export function buildProductSchema(product: ProductItem) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    sku: product.id,
    image: product.imageUrl || absoluteUrl("/icon.svg"),
    category: product.category,
    url: absoluteUrl(`/products/${product.slug}`),
    brand: {
      "@type": "Brand",
      name: product.brand,
    },
    offers: {
      "@type": "Offer",
      url: absoluteUrl(`/products/${product.slug}`),
      priceCurrency: "USD",
      price: product.price.toFixed(2),
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "Organization",
        name: STORE_CONFIG.brandName,
      },
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating.toFixed(1),
      reviewCount: product.reviewCount,
      bestRating: "5",
      worstRating: "1",
    },
    author: {
      "@type": "Person",
      name: AUTHOR_PROFILE.name,
      jobTitle: AUTHOR_PROFILE.role,
    },
  };
}

export function buildCollectionSchema(
  collection: StoreCollection,
  products: ProductItem[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${collection.title} | ${STORE_CONFIG.brandName}`,
    description: collection.subtitle,
    url: absoluteUrl(`/collections/${collection.slug}`),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: products.length,
      itemListElement: products.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: absoluteUrl(`/products/${product.slug}`),
        name: product.name,
      })),
    },
  };
}
