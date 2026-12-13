import { SITE_URL, SITE_CONFIG } from "@/data/site";
import { pageMeta } from "@/lib/metadata";
import Link from "next/link";
import SeoJsonLd from "@/components/SeoJsonLd";
import { DIRECTIONS, PROPERTY, TOWN } from "@/data/content";
import { GOOGLE_LISTING_URL } from "@/data/ratings";
import { CALL_PHONE, CALL_PHONE_TEXT, PHONE, PHONE_TEXT, enquiryLink } from "@/lib/enquiry";
import { Photo } from "@/components/site/photo";
import { PageHead } from "@/components/site/page-head";
import { Nearby } from "@/components/site/nearby";

const TITLE = "Directions & Map — Find Us in Tangalle";
const DESCRIPTION =
  "Directions to Lake View Villa Tangalle, our map location near Goyambokka Beach, and how to contact us by WhatsApp, phone or email.";

export const metadata = pageMeta({
  title: TITLE,
  description: DESCRIPTION,
  path: "/visit",
  keywords: ["Lake View Villa Tangalle location", "Lake View Villa Tangalle map", "Kadurupokuna Tangalle", "how to find the villa"],
});

const PIN = enquiryLink({ about: "directions" });

export default function Page() {
  return (
    <>
      <SeoJsonLd
        breadcrumb={[
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Visit", url: `${SITE_URL}/visit` },
        ]}
      />

      <PageHead
        here="Visit"
        title="Find the villa in Tangalle"
      >
        <address className="lede not-italic">
          Julgahawalagoda, Kadurupokuna South
          <br />
          Tangalle, Sri Lanka
        </address>
      </PageHead>
      <div className="wrap planks pb-12">
        <Photo
          name="drone_view_villa"
          alt="The lagoon and coconut groves around the villa, seen from the air"
          sizes="100vw"
          priority
          className="launch col-span-12 aspect-[21/9]"
        />
      </div>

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
              <Link href="/getting-to-tangalle" className="btn">
                How to get to Tangalle
              </Link>
            </div>
            <ul className="mt-10 space-y-2">
              <li>
                <a className="link numeral text-2xl" href={`tel:${PHONE}`}>
                  {PHONE_TEXT}
                </a>
              </li>
              <li>
                <a className="link numeral text-2xl" href={`tel:${CALL_PHONE}`}>
                  {CALL_PHONE_TEXT}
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
          <ul className="rows mb-12">
            {TOWN.map(([place, km, time]) => (
              <li key={place} className="grid grid-cols-[5.5rem_1fr] items-baseline gap-x-4 py-4 sm:grid-cols-[7rem_1fr_auto]">
                <span className="numeral text-3xl leading-none text-numeral">
                  {km}
                  <span className="ml-1 text-base">km</span>
                </span>{" "}
                <span className="text-lg font-semibold">{place}</span>{" "}
                <span className="soft col-start-2 text-sm sm:col-start-3">{time}</span>
              </li>
            ))}
          </ul>
          <Nearby />
        </div>
      </section>
    </>
  );
}
