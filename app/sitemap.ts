import type { MetadataRoute } from "next";
import { products } from "./data";
import { site } from "./site";

export const dynamic = "force-static";

const pages = [
  "",
  "experience",
  "products",
  "compare",
  ...products.map((p) => "products/" + p.slug),
  "how-strips-work",
  "about",
  "science",
  "ingredients",
  "faq",
  "contact",
  "privacy",
  "terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((path) => ({
    url: site + "/" + (path ? path + "/" : ""),
    priority: path ? 0.7 : 1,
  }));
}
