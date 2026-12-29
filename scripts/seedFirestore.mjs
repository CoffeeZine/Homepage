import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  applicationDefault,
  cert,
  getApps,
  initializeApp,
} from "firebase-admin/app";
import { FieldValue, getFirestore } from "firebase-admin/firestore";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIndex = line.indexOf("=");
    if (eqIndex === -1) continue;
    const key = line.slice(0, eqIndex).trim();
    let val = line.slice(eqIndex + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

loadEnvFile(path.join(projectRoot, ".env.local"));
loadEnvFile(path.join(projectRoot, ".env"));

const projectId =
  process.env.FIREBASE_PROJECT_ID ||
  process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ||
  "sos-company";

function initAdmin() {
  if (getApps().length > 0) return;

  if (process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
    const parsed = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY);
    initializeApp({
      credential: cert(parsed),
      projectId: parsed.project_id || projectId,
    });
    return;
  }

  if (process.env.FIREBASE_CLIENT_EMAIL && process.env.FIREBASE_PRIVATE_KEY) {
    initializeApp({
      credential: cert({
        projectId,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, "\n"),
      }),
      projectId,
    });
    return;
  }

  const localKeyPath = path.join(projectRoot, "service-account.json");
  if (fs.existsSync(localKeyPath)) {
    const parsed = JSON.parse(fs.readFileSync(localKeyPath, "utf8"));
    initializeApp({
      credential: cert(parsed),
      projectId: parsed.project_id || projectId,
    });
    return;
  }

  try {
    initializeApp({
      credential: applicationDefault(),
      projectId,
    });
  } catch {
    throw new Error(
      `Missing Firebase Admin credentials.\n` +
        `1. Open https://console.firebase.google.com/project/${projectId}/settings/serviceaccounts/adminsdk\n` +
        `2. Click "Generate new private key" and save the file as Homepage/service-account.json\n` +
        `3. Re-run: npm run seed:firestore`
    );
  }
}

async function seed() {
  initAdmin();
  const db = getFirestore();
  const catalogPath = path.join(projectRoot, "data", "seedCatalog.json");
  const catalog = JSON.parse(fs.readFileSync(catalogPath, "utf8"));

  const batch = db.batch();

  for (const col of catalog.collections) {
    batch.set(
      db.collection("collections").doc(col.id),
      { ...col, updatedAt: FieldValue.serverTimestamp() },
      { merge: true }
    );
  }

  for (const prod of catalog.products) {
    batch.set(
      db.collection("products").doc(prod.id),
      { ...prod, updatedAt: FieldValue.serverTimestamp() },
      { merge: true }
    );
  }

  for (const rev of catalog.reviews) {
    batch.set(
      db.collection("reviews").doc(rev.id),
      { ...rev, createdAt: FieldValue.serverTimestamp() },
      { merge: true }
    );
  }

  await batch.commit();
  console.log(
    `Seeded ${catalog.collections.length} collections, ${catalog.products.length} products, and ${catalog.reviews.length} reviews into project "${projectId}".`
  );
}

seed().catch((err) => {
  console.error("Firestore seed failed:", err.message || err);
  process.exit(1);
});
