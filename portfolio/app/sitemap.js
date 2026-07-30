import { getAllProjectSlugs } from "@/lib/github";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://christopherdameron.dev";

export default async function sitemap() {
  const slugs = await getAllProjectSlugs();
  const projectUrls = slugs.map((slug) => ({
    url: `${siteUrl}/projects/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...projectUrls,
  ];
}
