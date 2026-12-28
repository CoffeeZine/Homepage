import { getDownloadURL, ref } from "firebase/storage";
import { getFirebaseStorage } from "./firebase";

const urlCache = new Map<string, string>();

/**
 * Resolves a Firebase Storage object path (e.g. "products/whey.webp") or
 * direct HTTPS URL into a browser-ready image URL with in-memory caching.
 */
export async function resolveStorageImageUrl(
  imageUrl?: string,
  imagePath?: string
): Promise<string | null> {
  if (imageUrl) return imageUrl;
  if (!imagePath) return null;

  const cached = urlCache.get(imagePath);
  if (cached) return cached;

  const storage = getFirebaseStorage();
  if (!storage) return null;

  try {
    const downloadUrl = await getDownloadURL(ref(storage, imagePath));
    urlCache.set(imagePath, downloadUrl);
    return downloadUrl;
  } catch {
    return null;
  }
}
