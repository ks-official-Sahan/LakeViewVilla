import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SeoJsonLd from "@/components/SeoJsonLd";
import { GUIDES } from "@/data/guides";
import { SITE_URL } from "@/data/site";

export const metadata: Metadata = {
  title: "Things to Do near Tangalle — Local Guides",
  description:
    "Guides to the best places near Tangalle, with distances from Lake View Villa Tangalle: Goyambokka Beach, Rekawa turtles, Hummanaya Blowhole, Mulkirigala, Hiriketiya and Yala.",
  alternates: { canonical: "/guides" },
  openGraph: {
    title: "Things to Do near Tangalle — Local Guides | Lake View Villa Tangalle",
    description:
      "Beaches, turtles, temples and safaris near Tangalle, with distances and travel times from Lake View Villa Tangalle.",
    url: "/guides",
    images: [{ url: GUIDES[0].image, alt: GUIDES[0].imageAlt }],
  },
};

export default function GuidesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
      <SeoJsonLd
        breadcrumb={[
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Guides", url: `${SITE_URL}/guides` },
        ]}
      />
      <div className="container mx-auto px-4 pt-28 pb-20">
        <header className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold md:text-6xl">
            Things to do near Tangalle
          </h1>
          <p className="mt-4 text-lg text-slate-300 md:text-xl">
            Six places worth the trip from Lake View Villa Tangalle, with the
            distance and drive time from our door.
          </p>
        </header>

        <ul className="mx-auto mt-12 grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {GUIDES.map((g) => (
            <li key={g.slug}>
              <Link
                href={`/guides/${g.slug}`}
                className="group block h-full overflow-hidden rounded-2xl border border-white/20 bg-white/10 transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
              >
                <div className="relative aspect-[3/2]">
                  <Image
                    src={g.image}
                    alt={g.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h2 className="text-xl font-semibold">{g.place}</h2>
                  <p className="mt-1 text-sm text-cyan-300">
                    {g.distanceKm} km · {g.drive}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {g.description}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
