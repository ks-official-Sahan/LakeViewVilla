import Link from "next/link";
import { PageHead } from "@/components/site/page-head";
import SeoJsonLd from "@/components/SeoJsonLd";
import { ARTICLES } from "@/data/articles";
import { GUIDES } from "@/data/guides";
import { SITE_URL } from "@/data/site";
import { pageMeta } from "@/lib/metadata";
import { monthYear, serializeJsonLd } from "@/lib/utils";

export const metadata = pageMeta({
  title: "Tangalle Travel Blog: Seasons, Itineraries and Tips",
  description:
    "Articles from Lake View Villa Tangalle: when to visit, how to get here, where to stay, a three-day itinerary and Tangalle with children.",
  path: "/blog",
  keywords: ["Tangalle travel blog", "Tangalle travel tips", "Tangalle itinerary", "best time to visit Tangalle"],
});

// Newest first; the order in data/articles.ts stays the order they were written.
const posts = [...ARTICLES].sort((a, b) => b.updated.localeCompare(a.updated));

export default function BlogPage() {
  return (
    <>
      <SeoJsonLd
        breadcrumb={[
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Blog", url: `${SITE_URL}/blog` },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Tangalle travel articles",
            itemListElement: posts.map((a, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: a.title,
              url: `${SITE_URL}/${a.slug}`,
            })),
          }),
        }}
      />
      <PageHead
        here="Blog"
        title="Tangalle travel blog"
        aside={
          <>
            <p className="soft">
              For single places, beaches, temples and safaris, see the{" "}
              <Link className="link" href="/guides">
                {GUIDES.length} guides
              </Link>
              . For the rooms and rates, see{" "}
              <Link className="link" href="/stays">
                the stay
              </Link>
              .
            </p>
            <Link href="/#dates" className="btn btn-book mt-6">
              Ask about your dates
            </Link>
          </>
        }
      >
        <p className="lede soft">
          Planning notes from the family at Lake View Villa Tangalle: when to come, how to get
          here, where to stay and what to do once you arrive.
        </p>
      </PageHead>
      <section className="wrap planks pb-[clamp(4rem,9vw,8rem)]">
        <ol className="rows col-span-12 lg:col-span-8">
          {posts.map((a) => (
            <li key={a.slug} className="py-6">
              <h2 className="text-[clamp(1.25rem,2vw,1.6rem)]">
                <Link className="link link-hover" href={`/${a.slug}`}>
                  {a.label}
                </Link>
              </h2>
              <p className="soft mt-2">{a.description}</p>
              <p className="soft mt-2 text-sm">
                Updated <time dateTime={a.updated}>{monthYear(a.updated)}</time>
              </p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
