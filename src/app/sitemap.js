import services from "@/data/services";
import { getAllServiceLocationPages, isCoreLocation, coreLocationSlugs } from "@/lib/serviceLocation";

const baseUrl = "https://www.webxartist.com";

export default function sitemap() {
  // Automatically uses the current date whenever sitemap is generated
  const today = new Date("2026-12-29T00:00:00.000Z"); // stable lastmod: update only when content changes

  // =====================================================
  // STATIC PAGES
  // =====================================================

  const staticPages = [{ url: `${baseUrl}/privacy-policy`, lastModified: today, changeFrequency: "yearly", priority: 0.5 }, { url: `${baseUrl}/terms`, lastModified: today, changeFrequency: "yearly", priority: 0.5 }, { url: `${baseUrl}/refund-policy`, lastModified: today, changeFrequency: "yearly", priority: 0.5 }, { url: `${baseUrl}/cookie-policy`, lastModified: today, changeFrequency: "yearly", priority: 0.5 },
    {
      url: `${baseUrl}/`,
      lastModified: today,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: today,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/zahid-khan`,
      lastModified: today,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: today,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/pricing`,
      lastModified: today,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/whyus`,
      lastModified: today,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contactus`,
      lastModified: today,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  // =====================================================
  // MAIN SERVICE PAGES
  // =====================================================

  const servicePages = services.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: today,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  // =====================================================
  // SERVICE + LOCATION PAGES
  // =====================================================

  const serviceLocationPages = getAllServiceLocationPages().filter(({ location }) => isCoreLocation(location.slug)).map(
    ({ service, location }) => ({
      url: `${baseUrl}/services/${service.slug}/${location.slug}`,
      lastModified: today,
      changeFrequency: "monthly",
      priority: 0.8,
    }),
  );

  // =====================================================
  // COMPLETE SITEMAP
  // =====================================================

  const locationPages = [{ url: `${baseUrl}/locations`, lastModified: today, changeFrequency: "monthly", priority: 0.7 }, ...coreLocationSlugs.map((slug) => ({ url: `${baseUrl}/locations/${slug}`, lastModified: today, changeFrequency: "monthly", priority: 0.7 }))];
  return [...staticPages, ...servicePages, ...locationPages, ...serviceLocationPages];
}
