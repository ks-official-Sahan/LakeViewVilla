import type { Metadata } from "next";
import Link from "next/link";
import { LISTINGS, type ListingSlug } from "@/data/listings";
import { SITE_CONFIG, SITE_URL } from "@/data/site";
import { enquiryLink } from "@/lib/enquiry";
import { serializeJsonLd } from "@/lib/utils";

// Each Listing link is its own static route (app/links/<slug>/page.tsx), for the same
// reason as the guides: a dynamic segment would answer unknown slugs with a 200.
const title = (slug: ListingSlug) => `${SITE_CONFIG.name} on ${LISTINGS[slug].platform}`;

export function listingLinkMetadata(slug: ListingSlug): Metadata {
  return {
    robots: { index: false, follow: true },
    title: title(slug),
    description: LISTINGS[slug].lede,
    alternates: { canonical: `${SITE_URL}/links/${slug}` },
  };
}

export function ListingLinkPage({ slug }: { slug: ListingSlug }) {
  const l = LISTINGS[slug];
  return (
    <section className="wrap sec">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd({
            "@context": "https://schema.org",
            "@type": "WebPage",
            url: `${SITE_URL}/links/${slug}`,
            name: title(slug),
            mainEntity: { "@type": "Thing", sameAs: l.share },
          }),
        }}
      />
      <h1 className="text-[clamp(2rem,5vw,4rem)]">{title(slug)}</h1>
      <p className="lede soft mt-6">{l.lede}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={l.share} target="_blank" rel="noopener noreferrer" className="btn btn-book" data-cta={`outbound-${slug}`}>
          Open on {l.platform}
        </a>
        <a href={enquiryLink({ about: "availability" })} target="_blank" rel="noopener noreferrer" className="btn">
          Ask the family on WhatsApp
        </a>
      </div>
      <Link href="/" className="link mt-10 inline-block">
        Return to the home page
      </Link>
    </section>
  );
}
