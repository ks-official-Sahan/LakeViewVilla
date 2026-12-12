import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE_URL } from "@/data/site";
import SeoJsonLd from "@/components/SeoJsonLd";
import { FAQ_ITEMS, PROPERTY } from "@/data/content";
import { GOOGLE_LISTING_URL } from "@/data/ratings";
import { getListingData } from "@/lib/google-reviews";
import { EnquiryBar } from "@/components/site/enquiry-bar";
import { Photo } from "@/components/site/photo";
import { Drum } from "@/components/site/drum";
import { Nearby } from "@/components/site/nearby";
import { FaqList } from "@/components/site/faq-list";
import { ListingRatings, GuestReviews } from "@/components/sections/listing-ratings";

import { GUIDES } from "@/data/guides";

// The title and description are the site's own (app/layout.tsx).
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  keywords: [
    "Lake View Villa Tangalle",
    "Lake View Tangalle",
    "Lake View Homestay Tangalle",
    "Tangalle villa",
    "Tangalle lagoon villa",
    "private villa Tangalle",
    "family villa Tangalle",
    "villa near Goyambokka Beach",
    "Tangalle homestay",
    "where to stay in Tangalle",
  ],
};

const SPACES = [
  ["room_02_img_02", "Bedroom with a king bed, blue cushions and a mosquito net", "Bedroom one", "King bed, air conditioning, own bathroom"],
  ["new_img_6329", "Second bedroom with a king bed and green cushions", "Bedroom two", "King bed, air conditioning, own bathroom"],
  ["villa_outside_01", "Wooden chairs on the balcony, looking through palms to the lagoon", "Balcony", "Chairs over the lagoon, shaded all day"],
  ["kitchen_img_02", "Kitchen with a stove, fridge and dining table", "Kitchen", "Stove, fridge and a table for four"],
  ["villa_outside_02", "Covered terrace with a dining table", "Terrace", "Where dinner is served"],
  ["garden_img_03", "Stone path through the garden to the villa", "Garden", "Palms, a stone path, the family dog"],
] as const;

// The first screen's drum, in turning order; the first starts at the front.
const ARC = [
  ["villa_img_02", "Lake View Villa lit at night, two floors with a long balcony behind palms"],
  ["lake_img_01", "The lagoon at dusk, a tree leaning over still water"],
  ["room_02_img_02", "Bedroom with a king bed, blue cushions and a mosquito net"],
  ["garden_img_03", "Stone path through the garden to the villa"],
  ["new_photo_2025_11_16_10_46_39_2", "Kayaks under mangrove branches on Tangalle lagoon"],
  ["beach_img_01", "Swimmers in the sheltered bay at Goyambokka Beach"],
  ["villa_outside_01", "Wooden chairs on the balcony, looking through palms to the lagoon"],
  ["new_img_6329", "Second bedroom with a king bed and green cushions"],
  ["with_guests_05_dinning", "Guests at the terrace table with grilled fish, prawns and rice"],
  ["drone_view_villa", "The lagoon and coconut groves around the villa, seen from the air"],
  ["villa_img_01", "The villa at night: the upper balcony and the lit terrace below"],
] as const;

const STATEMENT =
  "A family home on a quiet lagoon in Tangalle. You take the whole upper floor: two bedrooms, two bathrooms, a kitchen and a wide balcony over the water. The family live downstairs and cook when you ask.";

const km = (slug: string) => GUIDES.find((g) => g.slug === slug)?.distanceKm;

export default async function HomePage() {
  const listing = await getListingData();
  const booking = listing.ratings[0];
  const beachMetres = PROPERTY.location.nearest_beach_m;
  const words = STATEMENT.split(" ");

  const DAY = [
    ["new_photo_2025_11_16_10_46_39_2", "Kayaks under mangrove branches on Tangalle lagoon", "Morning", "Kayak the mangroves", `The lagoon channels are ${km("tangalle-lagoon-kayaking")} km from the gate. The family books the kayak.`, "/guides/tangalle-lagoon-kayaking", "Read the kayak guide", "50% 100%"],
    ["beach_img_01", "Swimmers in the sheltered bay at Goyambokka Beach", "Afternoon", "Swim in a sheltered bay", `The sea is ${beachMetres} m away. Goyambokka Beach, the calm one, is ${km("goyambokka-beach")} km by road.`, "/guides/goyambokka-beach", "Read the beach guide", "50% 50%"],
    ["with_guests_05_dinning", "Guests at the terrace table with grilled fish, prawns and rice", "Evening", "Dinner on the terrace", "Rice and curry and grilled fish from the harbour, cooked by the family when you ask.", "/stays", "See the house", "50% 50%"],
  ] as const;

  return (
    <>
      <SeoJsonLd
        breadcrumb={[{ name: "Home", url: SITE_URL }]}
        faq={FAQ_ITEMS.map((f) => ({ q: f.question, a: f.answer }))}
      />

      {/* First screen: the name and one action, over a turning drum of photographs. */}
      <section className="hero" data-p="exit">
        {/* The sea a few hundred metres away: three swells, slow and faint, behind everything. */}
        <div className="sea" aria-hidden>
          <svg viewBox="0 0 2880 100" preserveAspectRatio="none" style={{ "--h": "38%", "--a": "6%", "--t": "41s" } as React.CSSProperties}>
            <path d="M0 50 Q360 10 720 50 T1440 50 T2160 50 T2880 50 V100 H0Z" />
          </svg>
          <svg viewBox="0 0 2880 100" preserveAspectRatio="none" style={{ "--h": "27%", "--a": "9%", "--t": "29s" } as React.CSSProperties}>
            <path d="M0 50 Q360 10 720 50 T1440 50 T2160 50 T2880 50 V100 H0Z" />
          </svg>
          <svg viewBox="0 0 2880 100" preserveAspectRatio="none" style={{ "--h": "16%", "--a": "13%", "--t": "19s" } as React.CSSProperties}>
            <path d="M0 50 Q360 10 720 50 T1440 50 T2160 50 T2880 50 V100 H0Z" />
          </svg>
        </div>
        <div className="wrap hero-copy">
          <p className="tag">Tangalle · Sri Lanka</p>
          <h1>
            <span>Lake View Villa</span>{" "}
            <span>
              <em>Tangalle</em>
            </span>
          </h1>
          <p className="lede">
            Two bedrooms above a quiet lagoon, {beachMetres} m from the sea. One family hosts you.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="#dates" className="btn btn-book max-md:hidden">
              Check dates
            </Link>
            <a href={booking.url} target="_blank" rel="noopener noreferrer" className="btn">
              {booking.score}/{booking.scale} on {booking.platform}, {booking.reviews} reviews
            </a>
          </div>
        </div>
        <Drum photos={ARC} />
      </section>

      {/* Across the fold: the dates. */}
      <div className="wrap">
        <div className="card lift">
          <EnquiryBar />
        </div>
      </div>

      {/* What it is, lit word by word. */}
      <section className="sec wrap">
        <p className="eyebrow">The house</p>
        <p className="words mt-8 max-w-[22ch] sm:max-w-none" data-p style={{ "--n": words.length } as React.CSSProperties}>
          {words.map((w, i) => (
            <span key={i} style={{ "--i": i } as React.CSSProperties}>
              {w}{" "}
            </span>
          ))}
        </p>
        <ul className="figures mt-12 max-w-3xl">
            {[
              ["2", "King bedrooms"],
              ["2", "Bathrooms"],
              [`${beachMetres} m`, "To the sea"],
              [`${PROPERTY.wifi.speed_mbps}`, "Mbps Wi-Fi"],
            ].map(([n, t]) => (
              <li key={t}>
                <span className="numeral">{n}</span>
                <small>{t}</small>
              </li>
            ))}
          </ul>
      </section>

      {/* The rooms: numbered panels, one open at a time. */}
      <section className="wrap pb-[clamp(4.5rem,10vw,9rem)]" aria-labelledby="rooms-heading">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="rooms-heading">
            The upper floor <em>is yours</em>
          </h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/stays" className="btn">See the rooms</Link>
            <Link href="/gallery" className="btn">Open the gallery</Link>
          </div>
        </div>
        <ul className="panels mt-10">
          {SPACES.map(([name, alt, title, text], i) => (
            <li key={name}>
              <Image src={`/villa/optimized/${name}.webp`} alt={alt} fill sizes="(min-width: 1024px) 50vw, 78vw" />
              <Link href="/stays">
                <span className="numeral" aria-hidden="true">0{i + 1}</span>
                <span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* A day here: the screen holds while three scenes pass. */}
      <section className="day" data-p aria-label="A day at the villa">
        <div className="day-pin">
          {DAY.map(([name, alt, when, title, text, href, cta, focus], i) => (
            <div key={name} className="day-scene" style={{ "--i": i } as React.CSSProperties}>
              <Image src={`/villa/optimized/${name}.webp`} alt={alt} fill sizes="100vw" style={{ objectPosition: focus }} />
              <div className="wrap">
                <p className="numeral">0{i + 1} / 03 · {when}</p>
                <h2 className="mt-4">{title}</h2>
                <p className="lede mt-5">{text}</p>
                <Link href={href} className="btn mt-7">{cta}</Link>
              </div>
            </div>
          ))}
          <span className="day-bar" aria-hidden="true" />
        </div>
      </section>

      {/* Proof, in guests' own words. */}
      <section className="sec">
        <div className="wrap">
          <p className="eyebrow mb-6">Reviews</p>
          <GuestReviews listing={listing} />
          <ListingRatings listing={listing} className="mt-10" />
        </div>
      </section>

      {/* Around the villa. */}
      <section className="band sec">
        <div className="wrap planks">
          <div className="col-span-12 lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow">Nearby</p>
              <h2 className="mt-6">
                Beaches, turtles, <em>temples</em>
              </h2>
              <p className="lede soft mt-6">
                Distances are by road from our gate. The family can book a driver, a kayak or a
                safari jeep for any of these.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/guides" className="btn">Read all twelve guides</Link>
                <Link href="/villas-in-tangalle" className="btn">Where to stay in Tangalle</Link>
              </div>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <Nearby limit={8} />
          </div>
        </div>
      </section>

      {/* The hosts. */}
      <section className="sec wrap planks items-center">
        <Photo
          name="with_guests_01"
          alt="The host family with two guests and the family dog in the garden"
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="col-span-12 aspect-[4/3] lg:col-span-6"
        />
        <div className="col-span-12 lg:col-span-5 lg:col-start-8">
          <p className="eyebrow">The family</p>
          <h2 className="mt-6 text-[clamp(1.75rem,3.6vw,3.25rem)]">
            Met by the people who <em>built the house</em>
          </h2>
          <p className="lede soft mt-6">
            Rice and curry, grilled fish from the harbour and fruit from the garden come to your
            table when you ask. You pay in cash when you leave.
          </p>
          <Link href="/visit" className="btn mt-8">Find the villa</Link>
        </div>
      </section>

      {/* Questions. */}
      <section className="band sec">
        <div className="wrap planks">
          <div className="col-span-12 lg:col-span-4">
            <p className="eyebrow">Questions</p>
            <h2 className="mt-6">
              Before <em>you ask</em>
            </h2>
            <Link href="/faq" className="btn mt-8">Read every answer</Link>
          </div>
          <div className="col-span-12 lg:col-span-7 lg:col-start-6">
            <FaqList items={FAQ_ITEMS.slice(0, 6)} />
          </div>
        </div>
      </section>

      {/* Close: the place name passes behind, and the dates once more. */}
      <section className="sec overflow-clip" data-p>
        <p className="display ghost" aria-hidden="true">
          Tangalle · Sri Lanka
        </p>
        <div className="wrap relative -mt-[clamp(1.5rem,6vw,6rem)]">
          <h2>
            Ask for <em>your dates</em>
          </h2>
          <p className="lede soft mt-6">
            Kadurupokuna South,{" "}
            <a className="link" href={GOOGLE_LISTING_URL} target="_blank" rel="noopener noreferrer">
              Tangalle, on Google Maps
            </a>
            . The family answers on WhatsApp.
          </p>
          <div className="card mt-8 max-w-5xl">
            <EnquiryBar id="dates-close" />
          </div>
        </div>
      </section>
    </>
  );
}
