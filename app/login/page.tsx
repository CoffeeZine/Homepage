import type { Metadata } from "next";
import LoginClient from "../../components/auth/LoginClient";
import Breadcrumb from "../../components/store/Breadcrumb";

export const metadata: Metadata = {
  title: "Sign In to Your Wellness Account",
  description:
    "Sign in to your SOS Company account to track wellness orders, save cart items, and leave verified product reviews.",
  alternates: {
    canonical: "/login",
  },
};

export default function LoginPage() {
  return (
    <section className="py-10 sm:py-16 bg-store-cream/60 px-4">
      <div className="max-w-md mx-auto mb-6">
        <Breadcrumb
          items={[
            { name: "Home", href: "/" },
            { name: "Sign In", href: "/login" },
          ]}
        />
      </div>
      <LoginClient />
    </section>
  );
}
