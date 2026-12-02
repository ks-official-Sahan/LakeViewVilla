// components/SeoJsonLd.tsx
// Page-level schema only. Organization, WebSite and the lodging entity come
// from siteGraph() in lib/seo, rendered once by the root layout.
import React from "react";
import { serializeJsonLd } from "@/lib/utils";

type Breadcrumb = { name: string; url: string };
type Faq = { q: string; a: string };

export default function SeoJsonLd({
  breadcrumb,
  faq,
}: {
  breadcrumb?: Breadcrumb[];
  faq?: Faq[];
}) {
  const blocks: any[] = [];

  if (breadcrumb && Array.isArray(breadcrumb) && breadcrumb.length) {
    blocks.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: breadcrumb.map((b, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: b.name,
        item: b.url,
      })),
    });
  }

  if (faq && Array.isArray(faq) && faq.length) {
    blocks.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }

  return (
    <>
      {blocks.map((b, idx) => (
        <script
          key={idx}
          id={`ld-${idx}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(b) }}
        />
      ))}
    </>
  );
}
