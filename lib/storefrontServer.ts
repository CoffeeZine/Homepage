import {
  COLLECTIONS,
  PRODUCTS,
  ProductItem,
  StoreCollection,
  TESTIMONIALS,
  TestimonialItem,
} from "../data/storeData";
import { getAdminDb } from "./firebaseAdmin";

export interface ServerStorefrontBundle {
  collections: StoreCollection[];
  products: ProductItem[];
  reviews: TestimonialItem[];
  loadedFromServer: boolean;
}

const LOCAL_FALLBACK_BUNDLE: ServerStorefrontBundle = {
  collections: COLLECTIONS,
  products: PRODUCTS,
  reviews: TESTIMONIALS,
  loadedFromServer: false,
};

export async function fetchServerStorefrontData(): Promise<ServerStorefrontBundle> {
  const adminDb = await getAdminDb();
  if (!adminDb) {
    return LOCAL_FALLBACK_BUNDLE;
  }

  try {
    const [colSnap, prodSnap, revSnap] = await Promise.all([
      adminDb.collection("collections").orderBy("sortOrder", "asc").get(),
      adminDb.collection("products").orderBy("featuredOrder", "asc").get(),
      adminDb.collection("reviews").orderBy("createdAt", "desc").get(),
    ]);

    const collections: StoreCollection[] = colSnap.docs.map((doc) => {
      const d = doc.data();
      return {
        id: String(d.id || doc.id),
        slug: String(d.slug || doc.id),
        title: String(d.title || ""),
        subtitle: String(d.subtitle || ""),
        itemCount: Number(d.itemCount || 0),
        accentBg: String(d.accentBg || "bg-store-cream"),
        accentText: String(d.accentText || "text-store-forest"),
        iconType: (d.iconType || "protein") as StoreCollection["iconType"],
        ...(d.imagePath ? { imagePath: String(d.imagePath) } : {}),
        ...(d.imageUrl ? { imageUrl: String(d.imageUrl) } : {}),
      };
    });

    const products: ProductItem[] = prodSnap.docs.map((doc) => {
      const d = doc.data();
      return {
        id: String(d.id || doc.id),
        slug: String(d.slug || doc.id),
        name: String(d.name || ""),
        brand: String(d.brand || ""),
        category: String(d.category || ""),
        categorySlug: String(d.categorySlug || ""),
        price: Number(d.price || 0),
        ...(typeof d.compareAtPrice === "number"
          ? { compareAtPrice: d.compareAtPrice }
          : {}),
        rating: Number(d.rating || 5),
        reviewCount: Number(d.reviewCount || 0),
        ...(d.badge ? { badge: d.badge as ProductItem["badge"] } : {}),
        shortDescription: String(d.shortDescription || ""),
        description: String(d.description || ""),
        variants: Array.isArray(d.variants) ? d.variants.map(String) : [],
        highlights: Array.isArray(d.highlights) ? d.highlights.map(String) : [],
        packagingType: (d.packagingType || "tub") as ProductItem["packagingType"],
        accentColor: String(d.accentColor || "#1B5E3F"),
        surfaceColor: String(d.surfaceColor || "#EEF4F0"),
        ...(d.imagePath ? { imagePath: String(d.imagePath) } : {}),
        ...(d.imageUrl ? { imageUrl: String(d.imageUrl) } : {}),
      };
    });

    const reviews: TestimonialItem[] = revSnap.docs.map((doc) => {
      const d = doc.data();
      return {
        id: doc.id,
        author: String(d.author || "Customer"),
        location: String(d.location || "Verified Customer"),
        productName: String(d.productName || ""),
        rating: Number(d.rating || 5),
        quote: String(d.quote || ""),
        verified: Boolean(d.verified),
      };
    });

    return {
      collections: collections.length > 0 ? collections : COLLECTIONS,
      products: products.length > 0 ? products : PRODUCTS,
      reviews: reviews.length > 0 ? reviews : TESTIMONIALS,
      loadedFromServer: true,
    };
  } catch {
    return LOCAL_FALLBACK_BUNDLE;
  }
}
