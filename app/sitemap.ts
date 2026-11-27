import type { MetadataRoute } from "next";
import { content } from "@/lib/content";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", ...content.en.cases.map(({ slug }) => `/work/${slug}`)];
  return paths.flatMap((path) => {
    const languages = { en: `${siteUrl}${path || "/"}`, id: `${siteUrl}/id${path}` };
    return [
      { url: languages.en, alternates: { languages } },
      { url: languages.id, alternates: { languages } },
    ];
  });
}
