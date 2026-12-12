import { Img as Image } from "@/components/site/img";
import Link from "next/link";
import SeoJsonLd from "@/components/SeoJsonLd";
import { GUIDES, GUIDES_PUBLISHED, GUIDES_UPDATED } from "@/data/guides";
import { SITE_CONFIG, SITE_URL } from "@/data/site";
import { ORGANIZATION_ID } from "@/lib/seo";
import { SHARE_IMAGE, pageMeta } from "@/lib/metadata";
import { monthYear, serializeJsonLd } from "@/lib/utils";
import { enquiryLink } from "@/lib/enquiry";
import PHOTOS from "@/data/guide-photos.json";

// Photographs of the places from Wikimedia Commons and Flickr, each under a licence that asks for its credit.
type Credit = { file: string; alt: string; author: string; license: string; licenseUrl: string; source: string };
const photosOf = (slug: string): Credit[] => (PHOTOS as Record<string, Credit[]>)[slug] ?? [];

// Our own photograph leads where we have one; the rest follow.
const picturesOf = (g: (typeof GUIDES)[number]) => {
  const credited = photosOf(g.slug);
  const lead = g.image ? { file: g.image, alt: g.imageAlt ?? g.place } : credited[0];
  return { lead, more: g.image ? credited : credited.slice(1), credited };
};

const mapQuery = (g: (typeof GUIDES)[number]) => encodeURIComponent(g.mapQuery ?? `${g.place}, Sri Lanka`);
const hasMap = (g: (typeof GUIDES)[number]) => g.mapQuery !== "";

// Each guide is its own static route (app/guides/<slug>/page.tsx) rather than
// a [slug] segment: with cacheComponents a dynamic segment answers unknown
// slugs with a 200 "soft 404", which search engines penalise.
const find = (slug: string) => {
  const g = GUIDES.find((x) => x.slug === slug);
  if (!g) throw new Error(`Unknown guide: ${slug}`);
  return g;
};

export function guideMetadata(slug: string) {
  const g = find(slug);
  const { lead } = picturesOf(g);
  return pageMeta({
    title: g.title,
    description: g.description,
    path: `/guides/${g.slug}`,
    keywords: [g.place, `${g.place} from Tangalle`, `how to get to ${g.place}`, "things to do in Tangalle"],
    image: lead ? { url: lead.file, alt: lead.alt } : SHARE_IMAGE,
    type: "article",
  });
}

// A photograph for the Article markup, with the credit its licence asks for; our own carry the villa's name.
const imageLd = (p: { file: string; alt: string } & Partial<Credit>) => ({
  "@type": "ImageObject",
  contentUrl: `${SITE_URL}${p.file}`,
  caption: p.alt,
  ...(p.author
    ? {
        creator: { "@type": "Person", name: p.author },
        creditText: `${p.author}, ${p.license}`,
        license: p.licenseUrl,
        acquireLicensePage: p.source,
      }
    : { creditText: SITE_CONFIG.name }),
});

export function GuidePage({ slug }: { slug: string }) {
  const g = find(slug);

  const url = `${SITE_URL}/guides/${g.slug}`;
  const whatsapp = enquiryLink({ about: "place", place: g.place });
  const { lead, more, credited } = picturesOf(g);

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
            ...(lead && { image: [lead, ...more].map(imageLd) }),
            datePublished: `${GUIDES_PUBLISHED}T00:00:00+05:30`,
            dateModified: `${GUIDES_UPDATED}T00:00:00+05:30`,
            mainEntityOfPage: url,
            about: { "@type": "TouristAttraction", name: g.place },
            author: { "@id": ORGANIZATION_ID },
            publisher: { "@id": ORGANIZATION_ID },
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
            <p className="soft mt-4 text-sm">
              Lake View Villa Tangalle. Updated <time dateTime={GUIDES_UPDATED}>{monthYear(GUIDES_UPDATED)}</time>.
            </p>
          </div>
          <p className="col-span-12 self-end lg:col-span-4">
            <span className="numeral block text-7xl leading-none text-numeral">
              {g.distanceKm}
              <span className="ml-2 text-3xl">km</span>
            </span>
            <span className="soft">from our gate, {g.drive}</span>
          </p>
          {lead && (
            <div className="photo col-span-12 aspect-[16/9] lg:aspect-[21/9]">
              <Image src={lead.file} alt={lead.alt} fill priority fetchPriority="high" sizes="100vw" />
            </div>
          )}
          {more.length > 0 && (
            <ul className="col-span-12 grid gap-(--plank) sm:grid-cols-2 lg:grid-cols-3">
              {more.map((p) => (
                <li key={p.file} className="photo aspect-[4/3]">
                  <Image src={p.file} alt={p.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                </li>
              ))}
            </ul>
          )}
          {credited.length > 0 && (
            <p className="soft col-span-12 text-sm">
              Photographs:{" "}
              {credited.map((p, i) => (
                <span key={p.file}>
                  {i > 0 && "; "}
                  <a className="link" href={p.source} target="_blank" rel="noopener noreferrer">
                    {p.author}
                  </a>{" "}
                  (
                  <a className="link" href={p.licenseUrl} target="_blank" rel="noopener noreferrer">
                    {p.license}
                  </a>
                  )
                </span>
              ))}
              .
            </p>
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
            <aside className="col-span-12 mt-12 lg:col-span-4 lg:col-start-9 lg:mt-0">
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

        {hasMap(g) && (
        <section className="sec wrap" aria-labelledby="map-heading">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="map-heading">On the map</h2>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${mapQuery(g)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              Open in Google Maps
            </a>
          </div>
          <div className="photo mt-10 aspect-[4/3] sm:aspect-[21/9]">
            <iframe
              src={`https://www.google.com/maps?q=${mapQuery(g)}&z=13&output=embed`}
              title={`Map showing ${g.place}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 size-full border-0"
            />
          </div>
        </section>
        )}

        <nav aria-label="More guides" className={hasMap(g) ? "wrap pb-[clamp(4.5rem,10vw,9rem)]" : "sec wrap"}>
          <h2>More places</h2>
          <ul className="rows mt-10 sm:columns-2 sm:gap-(--plank)">
            {GUIDES.filter((x) => x.slug !== g.slug).sort((x, y) => x.distanceKm - y.distanceKm).map((x) => (
              <li key={x.slug} className="break-inside-avoid">
                <Link href={`/guides/${x.slug}`} className="flex items-baseline gap-4 py-3">
                  <span className="numeral w-28 shrink-0 text-2xl whitespace-nowrap text-numeral">{x.distanceKm} km</span>{" "}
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
