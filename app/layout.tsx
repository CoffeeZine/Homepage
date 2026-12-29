import { Suspense } from "react";
import dynamic from "next/dynamic";
import { Inter } from "next/font/google";
import "../styles/globals.css";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import AnnouncementBar from "../components/store/AnnouncementBar";
import { AuthProvider } from "../context/AuthContext";
import { CartProvider } from "../context/CartContext";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

const CartDrawer = dynamic(() => import("../components/store/CartDrawer"), {
  ssr: false,
});

export const metadata = {
  title: "SOS Company | Naturally Strong, Everyday Wellness",
  description:
    "Clean, effective nutrition, daily vitamins, and eco-conscious personal care delivered to your door.",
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
