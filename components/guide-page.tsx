import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SeoJsonLd from "@/components/SeoJsonLd";
import { GUIDES } from "@/data/guides";
import { SITE_CONFIG, SITE_URL } from "@/data/site";
import { buildWhatsAppUrl, serializeJsonLd } from "@/lib/utils";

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
  return {
    title: g.title,
    description: g.description,
    alternates: { canonical: `/guides/${g.slug}` },
    openGraph: {
      type: "article",
      title: g.title,
      description: g.description,
      url: `/guides/${g.slug}`,
      ...(g.image && { images: [{ url: g.image, alt: g.imageAlt }] }),
    },
    twitter: {
      card: "summary_large_image",
      title: g.title,
      description: g.description,
      ...(g.image && { images: [g.image] }),
    },
  };
}

export function GuidePage({ slug }: { slug: string }) {
  const g = find(slug);

  const url = `${SITE_URL}/guides/${g.slug}`;
  const whatsapp = buildWhatsAppUrl(
    SITE_CONFIG.whatsappNumber,
    `Hi! I'd like to stay at Lake View Villa Tangalle and visit ${g.place}.`
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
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

      <article className="container mx-auto max-w-3xl px-4 pt-28 pb-20">
        <nav aria-label="Breadcrumb" className="text-sm text-slate-300">
          <Link href="/guides" className="underline underline-offset-4">
            Guides
          </Link>{" "}
          / <span aria-current="page">{g.place}</span>
        </nav>

        <h1 className="mt-4 text-4xl font-bold text-balance md:text-5xl">
          {g.title}
        </h1>
        <p className="mt-3 text-cyan-300">
          {g.distanceKm} km from Lake View Villa Tangalle · {g.drive}
        </p>

        {g.image && (
          <div className="relative mt-8 aspect-[3/2] overflow-hidden rounded-2xl">
            <Image
              src={g.image}
              alt={g.imageAlt ?? ""}
              fill
              priority
              sizes="(min-width: 768px) 768px, 100vw"
              className="object-cover"
            />
          </div>
        )}

        <p className="mt-8 text-lg leading-relaxed text-slate-200">{g.intro}</p>

        {g.sections.map((s) => (
          <section key={s.heading} className="mt-10">
            <h2 className="text-2xl font-semibold">{s.heading}</h2>
            <p className="mt-3 leading-relaxed text-slate-300">{s.body}</p>
          </section>
        ))}

        <section className="mt-10">
          <h2 className="text-2xl font-semibold">Tips</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-300">
            {g.tips.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold">Common questions</h2>
          <dl className="mt-3 space-y-5">
            {g.faq.map((f) => (
              <div key={f.q}>
                <dt className="font-semibold">{f.q}</dt>
                <dd className="mt-1 leading-relaxed text-slate-300">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <aside className="mt-12 rounded-2xl border border-white/20 bg-white/10 p-6">
          <h2 className="text-xl font-semibold">
            Stay at Lake View Villa Tangalle
          </h2>
          <p className="mt-2 text-slate-300">
            A private two-bedroom villa on the lagoon, {g.distanceKm} km from{" "}
            {g.place}.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-emerald-400 px-5 py-3 font-semibold text-slate-900 hover:bg-emerald-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
            >
              Ask on WhatsApp
            </a>
            <Link
              href="/stays"
              className="rounded-xl px-5 py-3 font-semibold ring-1 ring-white/30 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              See stays and rates
            </Link>
          </div>
        </aside>

        <nav aria-label="More guides" className="mt-12">
          <h2 className="text-xl font-semibold">More guides</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {GUIDES.filter((x) => x.slug !== g.slug).map((x) => (
              <li key={x.slug}>
                <Link
                  href={`/guides/${x.slug}`}
                  className="text-cyan-300 underline underline-offset-4"
                >
                  {x.place} ({x.distanceKm} km)
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </article>
    </div>
  );
}
