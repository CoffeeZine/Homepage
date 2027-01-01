import { ProductItem, STORE_CONFIG, StoreCollection } from "../data/storeData";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://coffeezine-homepage.vercel.app"
).replace(/\/+$/, "");

export const SITE_LOGO_URL = `${SITE_URL}/images/logo.webp`;
export const SITE_OG_IMAGE_URL = `${SITE_URL}/images/og-storefront.webp`;

/**
 * Store editorial & quality review attribution.
 * Update name/role/bio here with your real founder or editor profile anytime.
 */
export const AUTHOR_PROFILE = {
  name: "SOS Company Quality & Editorial Team",
  shortBadge: "SOS",
  role: "Product Sourcing & Label Verification Team",
  credentials: "Transparent Label Review · Third-Party Batch Checks",
  location: "Canada",
  bio: "Every product description and catalog guide on SOS Company is written and maintained by our in-house store team. We verify full ingredient panels, serving sizes, and third-party lab testing documentation before listing any supplement or personal-care item.",
  specialties: [
    "Transparent Ingredient Panels",
    "Third-Party Purity Verification",
    "Bioavailable Daily Nutrition",
    "Eco-Conscious Packaging",
  ],
  reviewedDate: "2027-01-01",
};

export interface BreadcrumbItem {
  name: string;
  href: string;
}

export function absoluteUrl(path: string): string {
  if (!path || path === "/") return SITE_URL;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * Cleanly trims meta descriptions on a sentence or word boundary so they never
 * cut off mid-word in search snippets.
 */
export function truncateMetaDescription(text: string, maxLength = 155): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= maxLength) return clean;

  const slice = clean.slice(0, maxLength);
  const lastPeriod = slice.lastIndexOf(".");
  if (lastPeriod >= Math.floor(maxLength * 0.55)) {
    return slice.slice(0, lastPeriod + 1).trim();
  }

  const lastSpace = slice.lastIndexOf(" ");
  const cut = lastSpace > 0 ? slice.slice(0, lastSpace) : slice;
  return `${cut.replace(/[,;:\s-]+$/, "")}.`;
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "OnlineStore",
    "@id": `${SITE_URL}/#organization`,
    name: STORE_CONFIG.brandName,
    url: SITE_URL,
    logo: SITE_LOGO_URL,
    image: SITE_OG_IMAGE_URL,
    description:
      "Clean, third-party tested nutritional supplements, daily vitamins, and eco-conscious personal care delivered directly to your door.",
    email: STORE_CONFIG.supportEmail,
    slogan: STORE_CONFIG.brandTagline,
    areaServed: ["CA", "US"],
  };
}

export function buildWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: STORE_CONFIG.brandName,
    url: SITE_URL,
    description:
      "Clean nutrition, daily vitamins, and eco-conscious everyday wellness storefront.",
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

export function buildAuthorSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#editorial-team`,
    name: AUTHOR_PROFILE.name,
    url: `${SITE_URL}/#author-bio`,
    logo: SITE_LOGO_URL,
    description: AUTHOR_PROFILE.bio,
    knowsAbout: AUTHOR_PROFILE.specialties,
    parentOrganization: {
      "@id": `${SITE_URL}/#organization`,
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
  const productImage = product.imageUrl
    ? absoluteUrl(product.imageUrl)
    : SITE_OG_IMAGE_URL;

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    sku: product.id,
    image: [productImage],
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
      priceValidUntil: "2027-12-31",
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
