import type { MetadataRoute } from "next";
import { absoluteUrl } from "../lib/seo";
import { fetchServerStorefrontData } from "../lib/storefrontServer";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { collections, products } = await fetchServerStorefrontData();
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      lastModified: now,
    },
    {
      url: absoluteUrl("/login"),
      lastModified: now,
    },
    {
      url: absoluteUrl("/register"),
      lastModified: now,
    },
  ];

  const collectionRoutes: MetadataRoute.Sitemap = collections.map((col) => ({
    url: absoluteUrl(`/collections/${col.slug}`),
    lastModified: now,
  }));

  const productRoutes: MetadataRoute.Sitemap = products.map((product) => ({
    url: absoluteUrl(`/products/${product.slug}`),
    lastModified: now,
  }));

  return [...staticRoutes, ...collectionRoutes, ...productRoutes];
}
