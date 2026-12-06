import type { MetadataRoute } from "next";
import { PRODUCTS } from "@shopnexa/api";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://shopnexa-ecommerce.vercel.app";
  return [
    { url: `${base}/`, lastModified: new Date(), changeFrequency: "daily", priority: 1 },
    { url: `${base}/cart`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.5 },
    { url: `${base}/checkout`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.5 },
    ...PRODUCTS.map((p) => ({
      url: `${base}/product/${p.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
