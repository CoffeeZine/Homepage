import {
  addDoc,
  collection,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  where,
} from "firebase/firestore";
import {
  COLLECTIONS,
  PRODUCTS,
  ProductItem,
  StoreCollection,
  TESTIMONIALS,
  TestimonialItem,
} from "../data/storeData";
import { getFirebaseDb, isFirebaseConfigured } from "./firebase";

export interface StorefrontDataBundle {
  collections: StoreCollection[];
  products: ProductItem[];
  reviews: TestimonialItem[];
  source: "firestore" | "fallback";
}

export async function fetchStorefrontData(): Promise<StorefrontDataBundle> {
  const db = getFirebaseDb();
  if (!isFirebaseConfigured || !db) {
    return {
      collections: COLLECTIONS,
      products: PRODUCTS,
      reviews: TESTIMONIALS,
      source: "fallback",
    };
  }

  try {
    const [colSnap, prodSnap, revSnap] = await Promise.all([
      getDocs(query(collection(db, "collections"), orderBy("sortOrder", "asc"))),
      getDocs(query(collection(db, "products"), orderBy("featuredOrder", "asc"))),
      getDocs(query(collection(db, "reviews"), orderBy("createdAt", "desc"))),
    ]);

    const collections = colSnap.empty
      ? COLLECTIONS
      : colSnap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<StoreCollection, "id">),
        }));

    const products = prodSnap.empty
      ? PRODUCTS
      : prodSnap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<ProductItem, "id">),
        }));

    const reviews = revSnap.empty
      ? TESTIMONIALS
      : revSnap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<TestimonialItem, "id">),
        }));

    const usedFirestore =
      !colSnap.empty || !prodSnap.empty || !revSnap.empty;

    return {
      collections,
      products,
      reviews,
      source: usedFirestore ? "firestore" : "fallback",
    };
  } catch {
    return {
      collections: COLLECTIONS,
      products: PRODUCTS,
      reviews: TESTIMONIALS,
      source: "fallback",
    };
  }
}

export async function createFirestoreReview(input: {
  userId: string;
  author: string;
  location: string;
  productName: string;
  rating: number;
  quote: string;
}): Promise<TestimonialItem> {
  const db = getFirebaseDb();
  if (!db) {
    throw new Error("Firebase Firestore is not configured.");
  }

  const docRef = await addDoc(collection(db, "reviews"), {
    userId: input.userId,
    author: input.author,
    location: input.location,
    productName: input.productName,
    rating: input.rating,
    quote: input.quote,
    verified: false,
    createdAt: serverTimestamp(),
  });

  return {
    id: docRef.id,
    author: input.author,
    location: input.location,
    productName: input.productName,
    rating: input.rating,
    quote: input.quote,
    verified: false,
  };
}

export async function upsertUserProfile(profile: {
  uid: string;
  email: string;
  displayName: string;
}): Promise<void> {
  const db = getFirebaseDb();
  if (!db) return;

  const payload: Record<string, unknown> = {
    uid: profile.uid,
    updatedAt: serverTimestamp(),
  };
  if (profile.email.trim()) {
    payload.email = profile.email.trim();
  }
  if (profile.displayName.trim()) {
    payload.displayName = profile.displayName.trim();
  }

  await setDoc(doc(db, "users", profile.uid), payload, { merge: true });
}

export interface CustomerOrderRecord {
  orderId: string;
  total: number;
  subtotal: number;
  shippingCost: number;
  status: string;
  itemsCount: number;
}

export async function fetchCustomerOrders(
  uid: string
): Promise<CustomerOrderRecord[]> {
  const db = getFirebaseDb();
  if (!isFirebaseConfigured || !db) return [];

  try {
    const snap = await getDocs(
      query(
        collection(db, "orders"),
        where("userId", "==", uid),
        orderBy("createdAt", "desc")
      )
    );

    return snap.docs.map((d) => {
      const data = d.data();
      const itemsList = Array.isArray(data.items) ? data.items : [];
      return {
        orderId: String(data.orderId || d.id),
        total: Number(data.total || 0),
        subtotal: Number(data.subtotal || 0),
        shippingCost: Number(data.shippingCost || 0),
        status: String(data.status || "confirmed"),
        itemsCount: itemsList.reduce(
          (sum, item) => sum + Number(item?.quantity || 1),
          0
        ),
      };
    });
  } catch {
    return [];
  }
}
