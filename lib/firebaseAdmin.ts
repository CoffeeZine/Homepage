import fs from "node:fs";
import path from "node:path";
import type { App } from "firebase-admin/app";
import type { Auth } from "firebase-admin/auth";
import type { Firestore } from "firebase-admin/firestore";

const projectId =
  process.env.FIREBASE_PROJECT_ID ||
  process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;

const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");
const serviceAccountJson = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;
const localServiceAccountPath = path.join(process.cwd(), "service-account.json");
const hasLocalServiceAccount = fs.existsSync(localServiceAccountPath);

export const isFirebaseAdminConfigured = Boolean(
  serviceAccountJson ||
    (projectId && clientEmail && privateKey) ||
    (process.env.GOOGLE_APPLICATION_CREDENTIALS && projectId) ||
    hasLocalServiceAccount
);

async function getAdminApp(): Promise<App | null> {
  if (!isFirebaseAdminConfigured) {
    return null;
  }

  try {
    const {
      applicationDefault,
      cert,
      getApp,
      getApps,
      initializeApp,
    } = await import("firebase-admin/app");

    if (getApps().length > 0) {
      return getApp();
    }

    if (serviceAccountJson) {
      const parsed = JSON.parse(serviceAccountJson);
      return initializeApp({
        credential: cert(parsed),
        projectId: parsed.project_id || projectId,
      });
    }

    if (projectId && clientEmail && privateKey) {
      return initializeApp({
        credential: cert({
          projectId,
          clientEmail,
          privateKey,
        }),
        projectId,
      });
    }

    if (hasLocalServiceAccount) {
      const parsed = JSON.parse(
        fs.readFileSync(localServiceAccountPath, "utf8")
      );
      return initializeApp({
        credential: cert(parsed),
        projectId: parsed.project_id || projectId,
      });
    }

    if (process.env.GOOGLE_APPLICATION_CREDENTIALS && projectId) {
      return initializeApp({
        credential: applicationDefault(),
        projectId,
      });
    }

    return null;
  } catch {
    return null;
  }
}

export async function getAdminDb(): Promise<Firestore | null> {
  const app = await getAdminApp();
  if (!app) return null;
  const { getFirestore } = await import("firebase-admin/firestore");
  return getFirestore(app);
}

export async function getAdminAuth(): Promise<Auth | null> {
  const app = await getAdminApp();
  if (!app) return null;
  const { getAuth } = await import("firebase-admin/auth");
  return getAuth(app);
}
