import type { Metadata } from "next";
import AccountClient from "../../components/auth/AccountClient";
import Breadcrumb from "../../components/store/Breadcrumb";

export const metadata: Metadata = {
  title: "Customer Account & Order History",
  description:
    "Manage your SOS Company customer profile, check your shopping bag, and review your wellness order history.",
  alternates: {
    canonical: "/account",
  },
};

export default function AccountPage() {
  return (
    <section className="py-10 sm:py-16 px-4 bg-store-cream/60">
      <div className="max-w-3xl mx-auto mb-6">
        <Breadcrumb
          items={[
            { name: "Home", href: "/" },
            { name: "Account", href: "/account" },
          ]}
        />
      </div>
      <AccountClient />
    </section>
  );
}
