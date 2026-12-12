import { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";
import { PROPERTY } from "@/data/property";
import { GUIDES, GUIDES_UPDATED } from "@/data/guides";
import { ARTICLES } from "@/data/articles";

// lastModified only where the content carries an edit date (guides, articles).
// Stamping URLs with the request time tells crawlers nothing, and Google ignores
// sitemaps whose dates prove unreliable.
// shortcut: guides share one GUIDES_UPDATED date, so a guide that did not change still
// gets the bump; move to per-guide dates when guides start changing independently.
export default function sitemap(): MetadataRoute.Sitemap {
  const images = PROPERTY.images_sample.map((src) => `${SITE_URL}/${src}`);

  return [
    { url: `${SITE_URL}/`, priority: 1.0, images: images.slice(0, 5) },
    { url: `${SITE_URL}/stays`, priority: 0.9 },
    { url: `${SITE_URL}/gallery`, priority: 0.8, images },
    { url: `${SITE_URL}/faq`, priority: 0.8 },
    { url: `${SITE_URL}/visit`, priority: 0.8 },
    // The blog lists the articles, so it changes when the newest one does.
    { url: `${SITE_URL}/blog`, lastModified: ARTICLES.map((a) => a.updated).sort().at(-1), priority: 0.7 },
    ...ARTICLES.map((a) => ({ url: `${SITE_URL}/${a.slug}`, lastModified: a.updated, priority: 0.8 })),
    { url: `${SITE_URL}/guides`, priority: 0.8 },
    ...GUIDES.map((g) => ({
      url: `${SITE_URL}/guides/${g.slug}`,
      lastModified: GUIDES_UPDATED,
      priority: 0.7,
      ...(g.image && { images: [`${SITE_URL}${g.image}`] }),
    })),
    { url: `${SITE_URL}/developer`, priority: 0.3 },
    { url: `${SITE_URL}/developer/cv`, priority: 0.2 },
  ];
}
