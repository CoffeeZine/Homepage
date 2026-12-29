import fs from "node:fs";
import path from "node:path";
import {
  App,
  applicationDefault,
  cert,
  getApp,
  getApps,
  initializeApp,
} from "firebase-admin/app";
import { Auth, getAuth } from "firebase-admin/auth";
import { Firestore, getFirestore } from "firebase-admin/firestore";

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
    process.env.GOOGLE_APPLICATION_CREDENTIALS ||
    hasLocalServiceAccount
);

function getAdminApp(): App | null {
  if (getApps().length > 0) {
    return getApp();
  }

  try {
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

export function getAdminDb(): Firestore | null {
  const app = getAdminApp();
  if (!app) return null;
  return getFirestore(app);
}

export function getAdminAuth(): Auth | null {
  const app = getAdminApp();
  if (!app) return null;
  return getAuth(app);
}
