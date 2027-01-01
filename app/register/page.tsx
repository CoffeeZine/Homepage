import type { Metadata } from "next";
import RegisterClient from "../../components/auth/RegisterClient";
import Breadcrumb from "../../components/store/Breadcrumb";

export const metadata: Metadata = {
  title: "Create Your Customer Account",
  description:
    "Create a free SOS Company customer account for faster checkout, order history tracking, and verified wellness reviews.",
  alternates: {
    canonical: "/register",
  },
};

export default function RegisterPage() {
  return (
    <section className="py-10 sm:py-16 bg-store-cream/60 px-4">
      <div className="max-w-md mx-auto mb-6">
        <Breadcrumb
          items={[
            { name: "Home", href: "/" },
            { name: "Create Account", href: "/register" },
          ]}
        />
      </div>
      <RegisterClient />
    </section>
  );
}
