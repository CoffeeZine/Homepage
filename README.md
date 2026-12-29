# SOS Company — E-Commerce Wellness Storefront

A Next.js 13 App Router e-commerce storefront inspired by clean Canadian wellness retail, powered by **Tailwind CSS** and **Firebase** (**Cloud Firestore**, **Firebase Authentication**, **Firebase Storage**, and **Firebase Admin SDK**).

---

## Features

- **Storefront Homepage (`/`)**
  - Dismissible promo announcement bar (`AnnouncementBar`)
  - Sticky header with live product search modal, customer account link, and cart badge (`Navbar`, `SearchModal`)
  - Editorial hero banner with featured duo quick-add (`HeroSection`)
  - Trust guarantees strip & interactive category collection cards (`TrustBar`, `CategoryGrid`)
  - Filterable & sortable product catalog with quick-view variant modal (`FeaturedProducts`, `ProductCard`, `QuickViewModal`)
  - Brand story, customer reviews (with authenticated review submission), and newsletter signup (`BrandStory`, `TestimonialsSection`, `NewsletterSection`)
  - Slide-over cart drawer with \$100 free-shipping progress bar and checkout form (`CartDrawer`)
- **Customer Accounts (`/login`, `/register`, `/account`)**
  - Email/Password and Google Sign-In via Firebase Authentication (`AuthContext`)
  - Customer profile and Firestore order history on `/account`
- **Server-Side APIs (`app/api/*`)**
  - `POST /api/newsletter` — Validates email and saves subscribers to Firestore `subscribers`
  - `POST /api/checkout` — Verifies optional Firebase ID token, recalculates authoritative product prices & shipping on the server, and records orders in Firestore `orders`
- **Security Rules**
  - `firestore.rules` — Public read for `products`, `collections`, `reviews`; authenticated review creation; owner-only `users` & `orders` reads; server-only writes for `orders` & `subscribers`
  - `storage.rules` — Public read for `products/**` and `collections/**`

---

## Getting Started

### 1. Install Dependencies

```bash
cd Homepage
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and fill in your Firebase project settings:

```bash
cp .env.example .env
```

- **Client SDK (`NEXT_PUBLIC_FIREBASE_*`)**: Found in **Firebase Console → Project Settings → General → Your apps (Web)**.
- **Admin SDK (optional for local preview, required to persist seeds, subscribers, and orders)**: Set `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, and `FIREBASE_PRIVATE_KEY` (or `GOOGLE_APPLICATION_CREDENTIALS`) from **Firebase Console → Project Settings → Service Accounts**.

### 3. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Firebase Setup & Seeding

1. **Select your Firebase project & deploy security rules**:
   ```bash
   npx -y firebase-tools@latest login
   npx -y firebase-tools@latest use <your-project-id>
   npx -y firebase-tools@latest deploy --only firestore:rules
   ```
   *(If Firebase Storage is enabled on your project, deploy both with `npx -y firebase-tools@latest deploy --only firestore:rules,storage`.)*

2. **Enable Authentication Providers**:
   In **Firebase Console → Authentication → Sign-in method**, enable **Email/Password** (and **Google** if desired).

3. **Seed Initial Firestore Catalog (`collections`, `products`, `reviews`)**:
   With Admin credentials configured in `.env`, run:
   ```bash
   npm run seed:firestore
   ```
   *(If Firestore has not been seeded yet, the storefront automatically falls back to `data/seedCatalog.json`.)*

---

## Available Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start Next.js development server |
| `npm run build` | Create optimized production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint checks |
| `npm run seed:firestore` | Seed `collections`, `products`, and `reviews` into Cloud Firestore |

---

## Project Structure

```text
Homepage/
├── app/
│   ├── account/page.tsx        # Customer profile & Firestore order history
│   ├── api/
│   │   ├── checkout/route.ts   # Server-validated order creation
│   │   └── newsletter/route.ts # Newsletter subscription endpoint
│   ├── login/page.tsx          # Firebase Auth sign-in
│   ├── register/page.tsx       # Firebase Auth sign-up
│   ├── layout.tsx              # Global shell (AuthProvider, CartProvider, Navbar, Footer)
│   └── page.tsx                # Storefront homepage
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   └── store/                  # Storefront UI sections, modals, and CartDrawer
├── context/
│   ├── AuthContext.tsx         # Firebase Auth state & actions
│   └── CartContext.tsx         # Persistent cart state
├── data/
│   ├── seedCatalog.json        # Shared catalog & seed data
│   └── storeData.ts            # Typed storefront configuration & exports
├── lib/
│   ├── firebase.ts             # Client Firebase SDK initialization
│   ├── firebaseAdmin.ts        # Server Firebase Admin SDK initialization
│   ├── storageImages.ts        # Firebase Storage image URL resolver
│   └── storefrontFirestore.ts  # Firestore queries & mutations
├── scripts/
│   └── seedFirestore.mjs       # One-command Firestore catalog seeder
├── firestore.rules
├── storage.rules
└── firebase.json
```
