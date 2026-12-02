import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SeoJsonLd from "@/components/SeoJsonLd";
import { GUIDES } from "@/data/guides";
import { SITE_URL } from "@/data/site";
import { serializeJsonLd } from "@/lib/utils";
import { enquiryLink } from "@/lib/enquiry";

// Each guide is its own static route (app/guides/<slug>/page.tsx) rather than
// a [slug] segment: with cacheComponents a dynamic segment answers unknown
// slugs with a 200 "soft 404", which search engines penalise.
const find = (slug: string) => {
  const g = GUIDES.find((x) => x.slug === slug);
  if (!g) throw new Error(`Unknown guide: ${slug}`);
  return g;
};

export function guideMetadata(slug: string): Metadata {
  const g = find(slug);
  const image = g.image ?? "/og";
  return {
    // The site name is added only where the whole title still fits a search result (60 characters).
    title: g.title.length > 43 ? { absolute: g.title } : g.title,
    description: g.description,
    alternates: { canonical: `/guides/${g.slug}` },
    openGraph: {
      type: "article",
      title: g.title,
      description: g.description,
      url: `/guides/${g.slug}`,
      images: [{ url: image, alt: g.imageAlt ?? g.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: g.title,
      description: g.description,
      images: [image],
    },
  };
}

export function GuidePage({ slug }: { slug: string }) {
  const g = find(slug);

  const url = `${SITE_URL}/guides/${g.slug}`;
  const whatsapp = enquiryLink({ about: "place", place: g.place });

  return (
    <>
      <SeoJsonLd
        breadcrumb={[
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Guides", url: `${SITE_URL}/guides` },
          { name: g.place, url },
        ]}
        faq={g.faq}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: g.title,
            description: g.description,
            ...(g.image && { image: `${SITE_URL}${g.image}` }),
            mainEntityOfPage: url,
            about: { "@type": "TouristAttraction", name: g.place },
            author: { "@id": `${SITE_URL}/#organization` },
            publisher: { "@id": `${SITE_URL}/#organization` },
          }),
        }}
      />

      <article>
        <header className="wrap planks pt-10 pb-16">
          <div className="col-span-12 lg:col-span-8">
            <nav aria-label="Breadcrumb" className="soft text-sm">
              <Link href="/guides" className="link">
                Guides
              </Link>{" "}
              / <span aria-current="page">{g.place}</span>
            </nav>
            <h1 className="mt-6 text-[clamp(1.6rem,3.4vw,3rem)]">{g.title}</h1>
          </div>
          <p className="col-span-12 self-end lg:col-span-4">
            <span className="numeral block text-7xl leading-none text-numeral">
              {g.distanceKm}
              <span className="ml-2 text-3xl">km</span>
            </span>
            <span className="soft">from our gate, {g.drive}</span>
          </p>
          {g.image && (
            <div className="photo col-span-12 aspect-[16/9] lg:aspect-[21/9]">
              <Image src={g.image} alt={g.imageAlt ?? ""} fill priority fetchPriority="high" sizes="100vw" />
            </div>
          )}
        </header>

        <div className="band sec">
          <div className="wrap planks">
            <div className="prose-villa col-span-12 lg:col-span-7">
              <p className="lede">{g.intro}</p>
              {g.sections.map((s) => (
                <section key={s.heading} className="mt-12">
                  <h2 className="text-[clamp(1.4rem,2.4vw,2rem)]">{s.heading}</h2>
                  <p className="mt-4">{s.body}</p>
                </section>
              ))}
              <section className="mt-12">
                <h2 className="text-[clamp(1.4rem,2.4vw,2rem)]">Common questions</h2>
                <dl className="mt-4 space-y-6">
                  {g.faq.map((f) => (
                    <div key={f.q}>
                      <dt className="font-bold">{f.q}</dt>
                      <dd className="mt-1">{f.a}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            </div>
            <aside className="col-span-12 lg:col-span-4 lg:col-start-9">
              <div className="lg:sticky lg:top-24">
                <h2 className="text-[clamp(1.4rem,2.4vw,2rem)]">Tips</h2>
                <ul className="rows mt-4">
                  {g.tips.map((t) => (
                    <li key={t} className="py-3">
                      {t}
                    </li>
                  ))}
                </ul>
                <p className="mt-10">
                  Lake View Villa Tangalle is {g.distanceKm} km from {g.place}. The family can
                  arrange the ride.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-book">
                    Ask on WhatsApp
                  </a>
                  <Link href="/stays" className="btn">
                    See the rooms
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>

        <nav aria-label="More guides" className="sec wrap">
          <h2>More places</h2>
          <ul className="rows mt-10 sm:columns-2 sm:gap-(--plank)">
            {GUIDES.filter((x) => x.slug !== g.slug).map((x) => (
              <li key={x.slug} className="break-inside-avoid">
                <Link href={`/guides/${x.slug}`} className="flex items-baseline gap-4 py-3">
                  <span className="numeral w-28 text-2xl whitespace-nowrap text-numeral">{x.distanceKm} km</span>
                  <span className="link font-semibold">{x.place}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </article>
    </>
  );
}
