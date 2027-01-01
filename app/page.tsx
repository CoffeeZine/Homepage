import type { Metadata } from "next";
import AuthorBio from "../components/store/AuthorBio";
import StorefrontHome from "../components/store/StorefrontHome";
import {
  SITE_URL,
  buildOrganizationSchema,
  buildWebsiteSchema,
} from "../lib/seo";
import { fetchServerStorefrontData } from "../lib/storefrontServer";

export const revalidate = 60;

export const metadata: Metadata = {
  title: {
    absolute: "SOS Company | Clean Nutrition & Everyday Wellness Store",
  },
  description:
    "Shop third-party tested supplements, sports nutrition, daily vitamins, eco personal care, and bath & recovery essentials with free shipping over $100.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "SOS Company | Clean Nutrition & Everyday Wellness Store",
    description:
      "Shop third-party tested supplements, sports nutrition, eco personal care, and bath & recovery essentials.",
    url: SITE_URL,
    type: "website",
  },
};

const Home = async () => {
  const bundle = await fetchServerStorefrontData();
  const orgSchema = buildOrganizationSchema();
  const websiteSchema = buildWebsiteSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <StorefrontHome
        initialCollections={bundle.collections}
        initialProducts={bundle.products}
        initialReviews={bundle.reviews}
        loadedFromServer={bundle.loadedFromServer}
        authorBioSlot={<AuthorBio />}
      />
    </>
  );
};

export default Home;
