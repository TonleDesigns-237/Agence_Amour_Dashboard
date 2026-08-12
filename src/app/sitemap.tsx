import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://agenceamour.com";

  // Main pages with priority and change frequency
  const pages = [
    {
      url: `${baseUrl}/`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
    {
      url: `${baseUrl}/signup`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    },
  ];

  // Language alternates for each page
  const languages = ["en", "fr", "it"];
  const pagesWithLanguages = [];

  for (const page of pages) {
    // Add main URL
    pagesWithLanguages.push(page);

    // Add language versions (except for signup which might be same)
    if (page.url !== `${baseUrl}/signup`) {
      for (const lang of languages) {
        pagesWithLanguages.push({
          url: `${baseUrl}/${lang}${page.url.replace(baseUrl, "")}`,
          lastModified: new Date(),
          changeFrequency: page.changeFrequency,
          priority: page.priority * 0.9, // Slightly lower priority for language versions
        });
      }
    }
  }

  return pagesWithLanguages;
}
