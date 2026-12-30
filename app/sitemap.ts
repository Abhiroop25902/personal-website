import type { MetadataRoute } from "next";
import { posts } from "@/app/data/writing";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://abhiroop.dev/" },
    { url: "https://abhiroop.dev/projects" },
    { url: "https://abhiroop.dev/writing" },
    ...posts.map(({ href, date }) => ({
      url: `https://abhiroop.dev${href}`,
      lastModified: date,
    })),
  ];
}
