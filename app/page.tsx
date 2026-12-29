import StorefrontHome from "../components/store/StorefrontHome";
import { fetchServerStorefrontData } from "../lib/storefrontServer";

export const revalidate = 60;

export const metadata = {
  title: "SOS Company | Clean Nutrition & Everyday Wellness Store",
  description:
    "Shop third-party tested supplements, sports nutrition, eco personal care, and bath & recovery essentials.",
};

const Home = async () => {
  const bundle = await fetchServerStorefrontData();

  return (
    <StorefrontHome
      initialCollections={bundle.collections}
      initialProducts={bundle.products}
      initialReviews={bundle.reviews}
      loadedFromServer={bundle.loadedFromServer}
    />
  );
};

export default Home;
