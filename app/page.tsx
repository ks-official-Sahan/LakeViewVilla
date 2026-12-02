import Image from "next/image";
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
  ["room_02_img_02", "Bedroom with a king bed, blue cushions and a mosquito net", "Bedroom one"],
  ["new_img_6329", "Second bedroom with a king bed and green cushions", "Bedroom two"],
  ["room_02_img_04_bathroom", "Bathroom with patterned blue tiles and a hot shower", "Bathroom"],
  ["kitchen_img_02", "Kitchen with a stove, fridge and dining table", "Kitchen"],
  ["villa_outside_02", "Covered terrace with a dining table", "Terrace"],
  ["garden_img_03", "Stone path through the garden to the villa", "Garden"],
] as const;

export default async function HomePage() {
  const listing = await getListingData();
  const booking = listing.ratings[0];
  const beachMetres = Math.round((PROPERTY.location.nearest_beach_distance_ft * 0.3048) / 50) * 50;

  return (
    <>
      <SeoJsonLd
        breadcrumb={[{ name: "Home", url: SITE_URL }]}
        faq={FAQ_ITEMS.map((f) => ({ q: f.question, a: f.answer }))}
      />

      {/* First screen: the place name, then the photograph rises over it. */}
      <section className="hero">
        <div className="hero-pin">
          <h1 className="contents">
            <span className="hero-row wrap settle">
              <span>Lake View Villa</span>
              <span className="sr-only"> Tangalle, </span>
              <span>on the lagoon</span>
            </span>
            <span className="display hero-big" aria-hidden="true">
              Tangalle
            </span>
          </h1>
          <div className="hero-photo">
            <Image
              src="/villa/optimized/villa_outside_01.webp"
              alt="Wooden chairs on the villa balcony, looking through palms to the lagoon"
              fill
              priority
              sizes="100vw"
            />
          </div>
          <p className="hero-end display text-[clamp(1.75rem,4vw,3.5rem)]">
            Two bedrooms above the water, <em>one family</em> downstairs
          </p>
          <Link href="#dates" className="btn btn-book hero-cta max-md:hidden">
            Check dates
          </Link>
        </div>
      </section>

      {/* Across the fold: the dates, and the house in five figures. */}
      <section className="band pb-[clamp(3rem,7vw,6rem)]">
        <div className="wrap">
          <div className="card lift">
            <EnquiryBar />
            <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-(--line) pt-8 sm:grid-cols-3 lg:grid-cols-5">
              {[
                ["2", "bedrooms, king beds"],
                ["2", "bathrooms"],
                [`${beachMetres} m`, "to the sea"],
                [`${PROPERTY.wifi.speed_mbps}`, "Mbps Wi-Fi"],
              ].map(([n, t]) => (
                <li key={t}>
                  <span className="numeral block text-5xl leading-none text-numeral">{n}</span>
                  <span className="soft mt-2 block text-sm">{t}</span>
                </li>
              ))}
              <li>
                <a href={booking.url} target="_blank" rel="noopener noreferrer" className="block">
                  <span className="numeral block text-5xl leading-none text-numeral">
                    {booking.score}
                    <span className="text-2xl">/{booking.scale}</span>
                  </span>
                  <span className="link mt-2 inline-block text-sm">
                    {booking.platform}, {booking.reviews} reviews
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* The rooms: the page scroll carries the row sideways. */}
      <section className="band rail pb-[clamp(3rem,7vw,6rem)]" aria-labelledby="rooms-heading">
        <div className="rail-pin">
          <div className="wrap planks items-end pb-10">
            <div className="col-span-12 lg:col-span-7">
              <p className="eyebrow">The house</p>
              <h2 id="rooms-heading" className="mt-4">
                The whole upper floor <em>is yours</em>
              </h2>
            </div>
            <div className="col-span-12 lg:col-span-5">
              <p className="soft">
                A family home on a quiet lagoon. You take the upper floor: two air-conditioned
                bedrooms, two bathrooms, a kitchen and a wide balcony over the water. The family
                live downstairs and cook when you ask.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/stays" className="btn">See the rooms</Link>
                <Link href="/gallery" className="btn">Open the gallery</Link>
              </div>
            </div>
          </div>
          <ul className="rail-track" tabIndex={0} aria-label="Rooms and spaces">
            {SPACES.map(([name, alt, plate]) => (
              <li key={name} className="relative overflow-hidden rounded-(--radius)">
                <Image src={`/villa/optimized/${name}.webp`} alt={alt} fill sizes="(min-width: 1024px) 40vw, 78vw" className="object-cover" />
                <span className="plate">{plate}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Proof, in guests' own words. */}
      <section className="sec">
        <div className="wrap">
          <GuestReviews listing={listing} />
          <ListingRatings listing={listing} className="mt-10" />
        </div>
      </section>

      {/* Around the villa. */}
      <section className="wrap planks pb-[clamp(4.5rem,10vw,9rem)]">
        <div className="col-span-12 lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <p className="eyebrow">Nearby</p>
            <h2 className="mt-4">
              Beaches, turtles, <em>temples</em>
            </h2>
            <p className="lede soft mt-6">
              Distances are by road from our gate. The family can book a driver, a kayak or a safari
              jeep for any of these.
            </p>
            <Photo
              name="new_photo_2025_11_16_10_46_39_2"
              alt="Kayaks under mangrove branches on Tangalle lagoon"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="mt-8 aspect-[4/3]"
            />
          </div>
        </div>
        <div className="col-span-12 lg:col-span-6 lg:col-start-7">
          <Nearby limit={8} />
          <Link href="/guides" className="btn mt-8">Read all twelve guides</Link>
        </div>
      </section>

      {/* The hosts: a statement that inks itself in as it is read. */}
      <section className="band sec">
        <div className="wrap planks items-center">
          <div className="col-span-12 lg:col-span-6">
            <p className="eyebrow">The family</p>
            <p className="display mt-6 text-[clamp(1.75rem,3.6vw,3.25rem)] leading-[1.12]">
              <span className="ink-fill">
                You are met by the people who built the house. Rice and curry, grilled fish from the
                harbour and fruit from the garden come to your table when you ask, and you pay in
                cash when you leave.
              </span>
            </p>
            <Link href="/visit" className="btn mt-10">Find the villa</Link>
          </div>
          <Photo
            name="with_guests_01"
            alt="The host family with two guests and the family dog in the garden"
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="col-span-12 aspect-[4/5] lg:col-span-5 lg:col-start-8"
          />
        </div>
      </section>

      {/* Questions. */}
      <section className="sec wrap planks">
        <div className="col-span-12 lg:col-span-4">
          <p className="eyebrow">Questions</p>
          <h2 className="mt-4">
            Before <em>you ask</em>
          </h2>
        </div>
        <div className="col-span-12 lg:col-span-7 lg:col-start-6">
          <FaqList items={FAQ_ITEMS.slice(0, 6)} />
          <Link href="/faq" className="btn mt-8">Read every answer</Link>
        </div>
      </section>

      {/* Close: the address slides past, and the dates once more. */}
      <section className="band sec overflow-clip">
        <p className="display slide-x text-[clamp(3.5rem,10vw,10rem)] leading-none whitespace-nowrap" aria-hidden="true">
          Kadurupokuna South, <em>Tangalle</em>
        </p>
        <div className="wrap mt-12">
          <p className="lede">
            Kadurupokuna South,{" "}
            <a className="link" href={GOOGLE_LISTING_URL} target="_blank" rel="noopener noreferrer">
              Tangalle, on Google Maps
            </a>
          </p>
          <div className="card mt-8 max-w-5xl">
            <EnquiryBar id="dates-close" />
          </div>
        </div>
      </section>
    </>
  );
}
