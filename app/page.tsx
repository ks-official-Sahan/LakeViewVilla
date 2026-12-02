import Link from "next/link";
import { SITE_URL } from "@/data/site";
import SeoJsonLd from "@/components/SeoJsonLd";
import { FAQ_ITEMS, PROPERTY } from "@/data/content";
import { GOOGLE_LISTING_URL } from "@/data/ratings";
import { getListingData } from "@/lib/google-reviews";
import { EnquiryBar } from "@/components/site/enquiry-bar";
import { Photo } from "@/components/site/photo";
import { Nearby } from "@/components/site/nearby";
import { FaqList } from "@/components/site/faq-list";
import { ListingRatings, GuestReviews } from "@/components/sections/listing-ratings";

const SPACES = [
  ["room_02_img_02", "Bedroom with a king bed, blue cushions and a mosquito net", "Bedroom one", "col-span-12 md:col-span-6 aspect-[4/3]"],
  ["new_img_6329", "Second bedroom with a king bed and green cushions", "Bedroom two", "col-span-6 md:col-span-3 aspect-[3/4] md:aspect-auto"],
  ["room_02_img_04_bathroom", "Bathroom with patterned blue tiles and a hot shower", "Bathroom", "col-span-6 md:col-span-3 aspect-[3/4] md:aspect-auto"],
  ["kitchen_img_02", "Kitchen with a stove, fridge and dining table", "Kitchen", "col-span-6 md:col-span-4 aspect-[4/3]"],
  ["villa_outside_02", "Covered terrace with a dining table", "Terrace", "col-span-6 md:col-span-4 aspect-[4/3]"],
  ["garden_img_03", "Stone path through the garden to the villa", "Garden", "col-span-12 md:col-span-4 aspect-[4/3]"],
] as const;

export default async function HomePage() {
  const listing = await getListingData();
  const booking = listing.ratings[0];

  return (
    <>
      <SeoJsonLd
        breadcrumb={[{ name: "Home", url: SITE_URL }]}
        faq={FAQ_ITEMS.map((f) => ({ q: f.question, a: f.answer }))}
      />

      {/* First screen: the name, the view, the dates. */}
      <section className="wrap pt-6 md:pt-8">
        <h1 className="settle">
          Two bedrooms above <span className="text-numeral">the lagoon</span>
        </h1>
        <div className="planks mt-6">
          <Photo
            name="villa_outside_01"
            alt="Wooden chairs on the villa balcony, looking through palms to the lagoon"
            sizes="(min-width: 768px) 66vw, 100vw"
            className="launch col-span-12 aspect-[4/3] md:col-span-8 md:aspect-auto md:h-[clamp(16rem,calc(100svh-31rem),40rem)]"
            priority
          />
          <Photo
            name="lake_img_01"
            alt="The lagoon at first light, still water under tall trees"
            sizes="(min-width: 768px) 33vw, 100vw"
            className="launch-2 col-span-12 hidden md:col-span-4 md:block"
            priority
          />
        </div>
      </section>
      <section className="band mt-(--plank)">
        <div className="wrap planks items-end py-6">
          <div className="col-span-12 lg:col-span-9">
            <EnquiryBar />
          </div>
          <a
            href={booking.url}
            target="_blank"
            rel="noopener noreferrer"
            className="col-span-12 flex items-baseline gap-3 lg:col-span-3 lg:justify-end"
          >
            <span className="numeral text-5xl leading-none">{booking.score}/{booking.scale}</span>
            <span className="link text-sm">
              {booking.platform}, {booking.reviews} reviews
            </span>
          </a>
        </div>
      </section>

      {/* The house, said plainly. */}
      <section className="sec wrap planks">
        <div className="col-span-12 lg:col-span-7">
          <h2>The whole upper floor is yours</h2>
          <p className="lede mt-8">
            Lake View Villa Tangalle is a family home on a quiet lagoon, {" "}
            {Math.round(PROPERTY.location.nearest_beach_distance_ft * 0.3048 / 50) * 50} metres from the sea. You take the
            upper floor: two air-conditioned bedrooms with king beds, two bathrooms, a kitchen and a
            wide balcony over the water.
          </p>
          <p className="lede soft mt-5">
            The family who own it live downstairs. They cook breakfast and dinner when you ask,
            arrange tuk-tuks and day trips, and otherwise leave you to the birds.
          </p>
        </div>
        <ul className="numeral col-span-12 self-end text-2xl leading-tight lg:col-span-4 lg:col-start-9">
          {[
            "2 bedrooms · 2 bathrooms",
            "Sleeps 4, cot on request",
            `Wi-Fi ${PROPERTY.wifi.speed_mbps} Mbps`,
            "Free parking",
            "Check-in any hour",
          ].map((t) => (
            <li key={t} className="border-t border-(--line) py-3 last:border-b">
              {t}
            </li>
          ))}
        </ul>
      </section>

      {/* The rooms, in whole planks. */}
      <section className="wrap pb-[clamp(4rem,9vw,8rem)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2>Inside and out</h2>
          <div className="flex gap-3">
            <Link href="/stays" className="btn">See the rooms</Link>
            <Link href="/gallery" className="btn">Open the gallery</Link>
          </div>
        </div>
        <div className="planks mt-10 md:grid-rows-[auto_auto]">
          {SPACES.map(([name, alt, plate, cls]) => (
            <Photo key={name} name={name} alt={alt} plate={plate} className={cls} sizes="(min-width: 768px) 50vw, 100vw" />
          ))}
        </div>
      </section>

      {/* Proof, in guests' own words. */}
      <section className="band sec">
        <div className="wrap">
          <GuestReviews listing={listing} />
          <ListingRatings listing={listing} className="mt-10" />
        </div>
      </section>

      {/* Around the villa. */}
      <section className="sec wrap planks">
        <div className="col-span-12 lg:col-span-5">
          <h2>What is near</h2>
          <p className="lede soft mt-8">
            Distances are by road from our gate. The family can book a driver, a kayak or a safari
            jeep for any of these.
          </p>
          <Photo
            name="new_photo_2025_11_16_10_46_39_2"
            alt="Kayaks under mangrove branches on Tangalle lagoon"
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="mt-10 aspect-[4/5]"
          />
        </div>
        <div className="col-span-12 lg:col-span-6 lg:col-start-7">
          <Nearby limit={8} />
          <Link href="/guides" className="btn mt-8">Read all twelve guides</Link>
        </div>
      </section>

      {/* The hosts. */}
      <section className="band sec">
        <div className="wrap planks items-center">
          <Photo
            name="with_guests_01"
            alt="The host family with two guests and the family dog in the garden"
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="col-span-12 aspect-[16/9] lg:col-span-7"
          />
          <div className="col-span-12 lg:col-span-4 lg:col-start-9">
            <h2>Kept by one family</h2>
            <p className="mt-8">
              You are met by the people who built the house. Rice and curry, grilled fish from the
              harbour and fruit from the garden come to your table on request, and you pay in cash
              when you leave.
            </p>
            <Link href="/visit" className="btn mt-8">Find the villa</Link>
          </div>
        </div>
      </section>

      {/* Questions. */}
      <section className="sec wrap planks">
        <h2 className="col-span-12 lg:col-span-4">Before you ask</h2>
        <div className="col-span-12 lg:col-span-7 lg:col-start-6">
          <FaqList items={FAQ_ITEMS.slice(0, 6)} />
          <Link href="/faq" className="btn mt-8">Read every answer</Link>
        </div>
      </section>

      {/* Close: the address set large, and the dates once more. */}
      <section className="band sec">
        <div className="wrap">
          <p className="hull-name text-[clamp(2rem,7vw,6rem)]">
            Kadurupokuna South, <a className="link" href={GOOGLE_LISTING_URL} target="_blank" rel="noopener noreferrer">Tangalle</a>
          </p>
          <div className="mt-12 max-w-5xl">
            <EnquiryBar id="dates-close" />
          </div>
        </div>
      </section>
    </>
  );
}
