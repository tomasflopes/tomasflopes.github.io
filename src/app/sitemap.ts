import type { MetadataRoute } from "next";
import { siteUrl } from "../seo";
import { getStories } from "../stories";
import { storyHref } from "../stories/href";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const stories = await getStories();
  return [
    { url: `${siteUrl}/` },
    ...stories.map((s) => ({ url: `${siteUrl}${storyHref(s.slug)}` })),
  ];
}
