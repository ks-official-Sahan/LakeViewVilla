import Link from "next/link";
import SeoJsonLd from "@/components/SeoJsonLd";
import { ARTICLES } from "@/data/articles";
import { PROPERTY } from "@/data/property";
import { LISTING_RATINGS, RATINGS_AS_OF, formatScore } from "@/data/ratings";
import { SITE_URL } from "@/data/site";
import { ORGANIZATION_ID } from "@/lib/seo";
import { SHARE_IMAGE, pageMeta } from "@/lib/metadata";
import { monthYear, serializeJsonLd } from "@/lib/utils";
import { Photo } from "@/components/site/photo";
import { PageHead } from "@/components/site/page-head";

// Each article is its own static route (app/<slug>/page.tsx), like the guides.
const find = (slug: string) => {
  const a = ARTICLES.find((x) => x.slug === slug);
  if (!a) throw new Error(`Unknown article: ${slug}`);
  return a;
};

export function articleMetadata(slug: string) {
  const a = find(slug);
  return pageMeta({ title: a.title, description: a.description, path: `/${a.slug}`, keywords: a.keywords, type: "article" });
}

export function ArticlePage({ slug }: { slug: string }) {
  const a = find(slug);
  const url = `${SITE_URL}/${a.slug}`;
  const guests = PROPERTY.occupancy.max_guests;

  return (
    <>
      <SeoJsonLd
        breadcrumb={[
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Blog", url: `${SITE_URL}/blog` },
          { name: a.label, url },
        ]}
        faq={a.faqMarkup ? a.faq : undefined}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: a.title,
            description: a.description,
            image: `${SITE_URL}${SHARE_IMAGE.url}`,
            datePublished: `${a.published}T00:00:00+05:30`,
            dateModified: `${a.updated}T00:00:00+05:30`,
            mainEntityOfPage: url,
            about: { "@type": "City", name: "Tangalle" },
            author: { "@id": ORGANIZATION_ID },
            publisher: { "@id": ORGANIZATION_ID },
          }),
        }}
      />
      <article>
        <PageHead long trail={[{ href: "/blog", label: "Blog" }]} here={a.label} title={a.heading}>
          <p className="lede soft">{a.intro}</p>
          <p className="soft mt-4 text-sm">
            Lake View Villa Tangalle. Updated{" "}
            <time dateTime={a.updated}>{monthYear(a.updated)}</time>.
          </p>
        </PageHead>
        <div className="wrap planks pb-16">
          <Photo
            name="drone_view_villa"
            alt="Lake View Villa Tangalle and the lagoon from above"
            sizes="100vw"
            priority
            className="col-span-12 aspect-[16/9] lg:aspect-[21/9]"
          />
        </div>

        <div className="band sec">
          <div className="wrap planks">
            <div className="prose-villa col-span-12 lg:col-span-7">
              {a.sections.map((s) => (
                <section key={s.heading} className="mb-12">
                  <h2 className="text-[clamp(1.4rem,2.4vw,2rem)]">{s.heading}</h2>
                  {s.body.map((p) => (
                    <p key={p} className="mt-4">
                      {p}
                    </p>
                  ))}
                  {s.link && (
                    <p className="mt-3">
                      <Link className="link" href={s.link[0]}>
                        {s.link[1]}
                      </Link>
                    </p>
                  )}
                </section>
              ))}
              <section>
                <h2 className="text-[clamp(1.4rem,2.4vw,2rem)]">Common questions</h2>
                <dl className="mt-4 space-y-6">
                  {a.faq.map((f) => (
                    <div key={f.q}>
                      <dt className="font-bold">{f.q}</dt>
                      <dd className="mt-1">{f.a}</dd>
                    </div>
                  ))}
                </dl>
              </section>
              {a.sources && (
                <section className="mt-12">
                  <h2 className="text-[clamp(1.4rem,2.4vw,2rem)]">Sources</h2>
                  <ul className="soft mt-4 space-y-1 text-sm">
                    {a.sources.map((s) => (
                      <li key={s.url}>
                        <a className="link" href={s.url} target="_blank" rel="noopener noreferrer">
                          {s.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
            <aside className="col-span-12 lg:col-span-4 lg:col-start-9">
              <div className="lg:sticky lg:top-24">
                <h2 className="text-[clamp(1.4rem,2.4vw,2rem)]">Lake View Villa Tangalle</h2>
                <ul className="rows mt-4">
                  <li className="py-3">Two king bedrooms, two bathrooms, sleeps {guests}</li>
                  <li className="py-3">Kitchen and a balcony over the lagoon</li>
                  <li className="py-3">{PROPERTY.location.nearest_beach_m} m from the sea</li>
                  <li className="py-3">The family live downstairs and cook on request</li>
                  <li className="py-3">
                    Guest ratings, {RATINGS_AS_OF}:{" "}
                    {LISTING_RATINGS.map((r) => `${r.platform} ${formatScore(r)} (${r.reviews} reviews)`).join(", ")}
                  </li>
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/#dates" className="btn btn-book">
                    Check dates
                  </Link>
                  <Link href="/stays" className="btn">
                    See the rooms
                  </Link>
                  <Link href="/guides" className="btn">
                    Things to do
                  </Link>
                </div>
                <ul className="mt-8 space-y-2">
                  {ARTICLES.filter((x) => x.slug !== a.slug).map((x) => (
                    <li key={x.slug}>
                      <Link className="link link-hover" href={`/${x.slug}`}>
                        {x.label}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link className="link" href="/blog">
                      All articles
                    </Link>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </article>
    </>
  );
}
