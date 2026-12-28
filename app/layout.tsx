import "../styles/globals.css";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import AnnouncementBar from "../components/store/AnnouncementBar";
import CartDrawer from "../components/store/CartDrawer";
import { AuthProvider } from "../context/AuthContext";
import { CartProvider } from "../context/CartContext";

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
    <html lang="en" suppressHydrationWarning={true}>
      <body
        suppressHydrationWarning={true}
        className="min-h-screen flex flex-col bg-white text-store-ink"
      >
        <AuthProvider>
          <CartProvider>
            <AnnouncementBar />
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <CartDrawer />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
