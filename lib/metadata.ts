import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";

// The picture a shared link shows. A JPEG file: chat apps do not all preview WebP.
export const SHARE_IMAGE = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  alt: "Lake View Villa Tangalle and the lagoon from above",
};

const SUFFIX = " | Lake View Villa";

// One page's metadata. A page that sets openGraph replaces the layout's whole object,
// so the site name, locale and picture are set here for every page.
export function pageMeta({
  title,
  description,
  path,
  keywords,
  image = SHARE_IMAGE,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  // What people search for that this page answers. Google ignores the tag; Bing and site searches read it.
  keywords?: string[];
  image?: { url: string; alt: string; width?: number; height?: number };
  type?: "website" | "article";
}): Metadata {
  // The site name is added only where the whole title still fits a search result (about 60 characters).
  const full = title.length > 43 ? title : title + SUFFIX;
  return {
    title: { absolute: full },
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      type,
      title: full,
      description,
      url: path,
      siteName: SITE_CONFIG.name,
      locale: "en_US",
      images: [image],
    },
    twitter: { card: "summary_large_image", title: full, description, images: [image.url] },
  };
}
