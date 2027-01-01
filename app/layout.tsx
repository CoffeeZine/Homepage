import { Suspense } from "react";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Inter } from "next/font/google";
import "../styles/globals.css";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import AnnouncementBar from "../components/store/AnnouncementBar";
import { AuthProvider } from "../context/AuthContext";
import { CartProvider } from "../context/CartContext";
import { SITE_URL } from "../lib/seo";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

const CartDrawer = dynamic(() => import("../components/store/CartDrawer"), {
  ssr: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "SOS Company | Naturally Strong, Everyday Wellness",
    template: "%s | SOS Company",
  },
  description:
    "Clean, third-party tested nutrition, daily vitamins, and eco-conscious personal care delivered to your door.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    type: "website",
    siteName: "SOS Company",
    locale: "en_CA",
    url: SITE_URL,
    title: "SOS Company | Naturally Strong, Everyday Wellness",
    description:
      "Clean, third-party tested nutrition, daily vitamins, and eco-conscious personal care delivered to your door.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SOS Company | Naturally Strong, Everyday Wellness",
    description:
      "Clean, third-party tested nutrition, daily vitamins, and eco-conscious personal care delivered to your door.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning={true} className={inter.className}>
      <body
        suppressHydrationWarning={true}
        className="min-h-screen flex flex-col bg-white text-store-ink"
      >
        <AuthProvider>
          <CartProvider>
            <AnnouncementBar />
            <Navbar />
            <main className="flex-1">
              <Suspense fallback={null}>{children}</Suspense>
            </main>
            <Footer />
            <CartDrawer />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
