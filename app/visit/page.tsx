import { SITE_URL, SITE_CONFIG } from "@/data/site";
import type { Metadata } from "next";
import SeoJsonLd from "@/components/SeoJsonLd";
import { DIRECTIONS, PROPERTY } from "@/data/content";
import { GOOGLE_LISTING_URL } from "@/data/ratings";
import { buildWhatsAppUrl } from "@/lib/utils";
import { Photo } from "@/components/site/photo";
import { Nearby } from "@/components/site/nearby";

const TITLE = "Location & Directions — How to Find Us in Tangalle";
const DESCRIPTION =
  "Directions to Lake View Villa Tangalle, our map location near Goyambokka Beach, and how to contact us by WhatsApp, phone or email.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/visit" },
  openGraph: {
    title: `${TITLE} | Lake View Villa`,
    description: DESCRIPTION,
    url: `${SITE_URL}/visit`,
    type: "website",
    images: [
      { url: "/villa/optimized/drone_view_villa.webp", width: 1200, height: 630, alt: "Lake View Villa Tangalle" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | Lake View Villa`,
    description: DESCRIPTION,
    images: ["/villa/optimized/drone_view_villa.webp"],
  },
};

const PIN = buildWhatsAppUrl(
  "Hello, I need directions to Lake View Villa Tangalle. Could you share the exact pin?"
);

export default function Page() {
  return (
    <>
      <SeoJsonLd
        breadcrumb={[
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Visit", url: `${SITE_URL}/visit` },
        ]}
      />

      <section className="wrap planks pt-10 pb-12">
        <h1 className="settle col-span-12 lg:col-span-8">Find the villa</h1>
        <address className="lede col-span-12 self-end not-italic lg:col-span-4">
          Julgahawalagoda, Kadurupokuna South
          <br />
          Tangalle, Sri Lanka
        </address>
        <Photo
          name="drone_view_villa"
          alt="The lagoon and coconut groves around the villa, seen from the air"
          sizes="100vw"
          priority
          className="launch col-span-12 aspect-[21/9]"
        />
      </section>

      <section className="band sec">
        <div className="wrap planks">
          <div className="col-span-12 lg:col-span-5">
            <h2>Getting here</h2>
            <ol className="rows mt-10">
              {DIRECTIONS.map((d, i) => (
                <li key={d} className="grid grid-cols-[3rem_1fr] items-baseline py-4">
                  <span className="numeral text-3xl leading-none">{i + 1}</span>
                  {d}
                </li>
              ))}
            </ol>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={PIN} target="_blank" rel="noopener noreferrer" className="btn btn-book">
                Ask for the pin on WhatsApp
              </a>
              <a href={GOOGLE_LISTING_URL} target="_blank" rel="noopener noreferrer" className="btn">
                Open Google Maps
              </a>
            </div>
            <ul className="mt-10 space-y-2">
              <li>
                <a className="link numeral text-2xl" href={`tel:${SITE_CONFIG.whatsappNumber}`}>
                  {SITE_CONFIG.whatsappNumberText}
                </a>
              </li>
              <li>
                <a className="link break-all" href={`mailto:${PROPERTY.email}`}>
                  {PROPERTY.email}
                </a>
              </li>
            </ul>
          </div>
          <div className="photo col-span-12 min-h-[24rem] lg:col-span-7">
            <iframe
              src={SITE_CONFIG.googleMapsUrl}
              title="Map showing Lake View Villa Tangalle"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 size-full border-0"
            />
          </div>
        </div>
      </section>

      <section className="sec wrap planks">
        <div className="col-span-12 lg:col-span-4">
          <h2>From our gate</h2>
          <p className="lede soft mt-8">
            Road distances, nearest first. The family can call a tuk-tuk or a driver for any of
            them.
          </p>
        </div>
        <div className="col-span-12 lg:col-span-7 lg:col-start-6">
          <Nearby />
        </div>
      </section>
    </>
  );
}
