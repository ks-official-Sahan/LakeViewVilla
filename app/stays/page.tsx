import { SITE_URL } from "@/data/site";
import type { Metadata } from "next";
import { getListingData } from "@/lib/google-reviews";
import SeoJsonLd from "@/components/SeoJsonLd";
import { PROPERTY } from "@/data/content";
import { EnquiryBar } from "@/components/site/enquiry-bar";
import { Photo } from "@/components/site/photo";
import { ListingRatings, GuestReviews } from "@/components/sections/listing-ratings";

const DESCRIPTION =
  "Book Tangalle accommodation at Lake View Villa. Check rates and reserve your private room in Tangalle. Perfect for a serene lagoon getaway in Sri Lanka.";

export const metadata: Metadata = {
  title: "Tangalle Accommodation — Stays & Rates",
  description: DESCRIPTION,
  keywords: [
    "Tangalle accommodation",
    "Tangalle rental",
    "private room Tangalle",
    "best places to stay in Tangalle",
    "Tangalle villa",
    "Tangalle lagoon stay",
    "Sri Lanka villa",
    "private villa",
    "best rate WhatsApp",
  ],
  alternates: { canonical: "/stays" },
  openGraph: {
    title: "Tangalle Accommodation — Stays & Rates | Lake View Villa",
    description: DESCRIPTION,
    url: `${SITE_URL}/stays`,
    type: "website",
    images: [
      {
        url: "/villa/optimized/drone_view_villa.webp",
        width: 1200,
        height: 630,
        alt: "Lake View Villa Tangalle — lagoon at sunrise",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tangalle Accommodation — Stays & Rates | Lake View Villa",
    description: "Book Tangalle accommodation at Lake View Villa. Check rates and reserve your private room in Tangalle.",
    images: ["/villa/optimized/drone_view_villa.webp"],
  },
};

// Each space: two photographs and what is in it.
const SPACES = [
  {
    name: "Bedroom one",
    photos: [
      ["room_02_img_02", "King bed with blue cushions under a mosquito net"],
      ["room_02_img_04_bathroom", "Bathroom with patterned blue tiles and a hot shower"],
    ],
    text: "A king bed under a net, air conditioning and a ceiling fan, a wardrobe, and its own bathroom with hot water.",
  },
  {
    name: "Bedroom two",
    photos: [
      ["new_img_6329", "King bed with green cushions and a folded towel swan"],
      ["room_01_img_04_bathroom", "Bathroom with timber-look tiles and a rain shower"],
    ],
    text: "The same again in green: king bed, net, air conditioning, fan and a second bathroom. A wooden cot fits here for a baby, free on request.",
  },
  {
    name: "Kitchen and table",
    photos: [
      ["kitchen_img_02", "Kitchen with a stove, fridge and a small dining table"],
      ["with_guests_04_dinning", "Guests at dinner on the terrace"],
    ],
    text: "A stove, fridge, kettle and washing machine if you want to cook. Most guests let the family do it: breakfast and dinner are made to order.",
  },
  {
    name: "Balcony and garden",
    photos: [
      ["villa_outside_01", "Wooden chairs on the balcony facing palms and the lagoon"],
      ["garden_img_03", "Stone path through the garden"],
    ],
    text: "A wide balcony with planter chairs over the water, a covered terrace for meals, and a garden of fruit trees with room to park.",
  },
] as const;

const RULES = [
  ["Guests", `Up to ${PROPERTY.occupancy.max_guests}`],
  ["Check-in", "Any hour; tell us when you land"],
  ["Check-out", "By 11:00"],
  ["Children", "Welcome; cot free for under-twos"],
  ["Pets", "Welcome, no charge"],
  ["Smoking", "Outside only"],
  ["Payment", "Cash, on departure"],
  ["Wi-Fi", `${PROPERTY.wifi.speed_mbps} Mbps, every room`],
] as const;

export default async function Page() {
  const listing = await getListingData();
  return (
    <>
      <SeoJsonLd
        breadcrumb={[
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Stays", url: `${SITE_URL}/stays` },
        ]}
      />

      <section className="wrap planks pt-10 pb-12">
        <h1 className="settle col-span-12 lg:col-span-8">Stay on the upper floor</h1>
        <p className="lede soft col-span-12 self-end lg:col-span-4">
          Two bedrooms, two bathrooms, a kitchen and a balcony over Tangalle lagoon. One booking
          takes all of it.
        </p>
      </section>

      <section className="band">
        <div className="wrap py-6">
          <EnquiryBar />
          <p className="soft mt-3 text-sm">
            The rate depends on your dates and the length of your stay. The family answers on
            WhatsApp, usually within the hour.
          </p>
        </div>
      </section>

      {SPACES.map((s, i) => (
        <section key={s.name} className="wrap planks items-center pt-[clamp(4rem,9vw,8rem)]">
          <Photo
            name={s.photos[0][0]}
            alt={s.photos[0][1]}
            sizes="(min-width: 1024px) 50vw, 100vw"
            priority={i === 0}
            className={`col-span-12 aspect-[4/3] lg:col-span-6 ${i % 2 ? "lg:order-2" : ""}`}
          />
          <Photo
            name={s.photos[1][0]}
            alt={s.photos[1][1]}
            sizes="(min-width: 1024px) 25vw, 50vw"
            className={`col-span-6 aspect-[3/4] lg:col-span-3 ${i % 2 ? "lg:order-1" : ""}`}
          />
          <div className={`col-span-6 lg:col-span-3 ${i % 2 ? "lg:order-0" : ""}`}>
            <h2 className="text-[clamp(1.4rem,2.6vw,2.25rem)]">{s.name}</h2>
            <p className="mt-5">{s.text}</p>
          </div>
        </section>
      ))}

      <section className="sec wrap planks">
        <h2 className="col-span-12 lg:col-span-4">House rules</h2>
        <dl className="rows col-span-12 lg:col-span-7 lg:col-start-6">
          {RULES.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[8rem_1fr] gap-4 py-4">
              <dt className="numeral text-xl text-numeral">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="band sec">
        <div className="wrap">
          <GuestReviews listing={listing} />
          <ListingRatings listing={listing} className="mt-10" />
          <div className="mt-14 max-w-5xl">
            <EnquiryBar id="dates-close" />
          </div>
        </div>
      </section>
    </>
  );
}
