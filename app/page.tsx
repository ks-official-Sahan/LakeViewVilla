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

// Three shorelines across a bay seen from above, 1440 by 400: a shallow curve with beach cusps.
const SHORE = [
  "M-60 198C-55 199 -40 200 -30 202C-20 204 -10 212 0 211C10 211 20 201 30 198C40 196 50 198 60 198C70 197 80 195 90 195C100 194 110 194 120 195C130 196 140 198 150 199C160 200 170 203 180 202C190 201 200 194 210 192C220 190 230 190 240 190C250 189 260 191 270 190C280 190 290 188 300 188C310 189 320 195 330 196C340 197 350 194 360 192C370 190 380 188 390 186C400 185 410 184 420 183C430 182 440 180 450 180C460 180 470 180 480 182C490 184 500 194 510 193C520 193 530 183 540 180C550 177 560 177 570 175C580 174 590 174 600 173C610 173 620 171 630 171C640 172 650 174 660 175C670 177 680 181 690 179C700 178 710 169 720 167C730 165 740 165 750 165C760 165 770 165 780 166C790 166 800 166 810 167C820 168 830 171 840 171C850 172 860 170 870 169C880 168 890 167 900 166C910 165 920 164 930 164C940 163 950 162 960 163C970 164 980 165 990 169C1000 172 1010 182 1020 182C1030 182 1040 171 1050 170C1060 168 1070 171 1080 170C1090 170 1100 168 1110 169C1120 169 1130 172 1140 174C1150 176 1160 179 1170 182C1180 184 1190 189 1200 189C1210 188 1220 182 1230 181C1240 180 1250 181 1260 182C1270 183 1280 185 1290 187C1300 189 1310 190 1320 192C1330 195 1340 201 1350 203C1360 205 1370 204 1380 204C1390 203 1400 201 1410 201C1420 201 1430 202 1440 202C1450 203 1460 203 1470 205C1480 207 1495 212 1500 213",
  "M-60 241C-55 239 -40 234 -30 231C-20 228 -10 225 0 223C10 221 20 218 30 217C40 216 50 217 60 216C70 215 80 211 90 210C100 210 110 213 120 215C130 216 140 221 150 220C160 218 170 210 180 207C190 204 200 204 210 202C220 201 230 200 240 200C250 199 260 200 270 199C280 199 290 197 300 198C310 198 320 203 330 204C340 206 350 208 360 207C370 206 380 199 390 197C400 195 410 196 420 196C430 195 440 195 450 194C460 194 470 193 480 193C490 193 500 193 510 195C520 196 530 200 540 202C550 204 560 206 570 206C580 205 590 199 600 197C610 196 620 197 630 197C640 198 650 199 660 199C670 199 680 199 690 200C700 200 710 202 720 203C730 205 740 209 750 210C760 211 770 210 780 209C790 208 800 205 810 204C820 203 830 205 840 205C850 206 860 206 870 206C880 207 890 208 900 209C910 209 920 207 930 209C940 211 950 221 960 222C970 223 980 218 990 216C1000 214 1010 212 1020 211C1030 210 1040 210 1050 210C1060 209 1070 209 1080 209C1090 210 1100 211 1110 212C1120 213 1130 213 1140 215C1150 217 1160 225 1170 225C1180 225 1190 217 1200 215C1210 212 1220 213 1230 212C1240 211 1250 210 1260 211C1270 211 1280 214 1290 214C1300 215 1310 213 1320 214C1330 215 1340 219 1350 221C1360 223 1370 226 1380 225C1390 225 1400 219 1410 218C1420 217 1430 219 1440 219C1450 220 1460 220 1470 220C1480 220 1495 220 1500 220",
  "M-60 249C-55 248 -40 244 -30 244C-20 244 -10 248 0 248C10 249 20 249 30 248C40 246 50 240 60 238C70 235 80 234 90 233C100 232 110 231 120 231C130 232 140 236 150 237C160 239 170 241 180 240C190 239 200 231 210 229C220 227 230 229 240 229C250 229 260 226 270 227C280 228 290 232 300 233C310 235 320 237 330 235C340 234 350 227 360 226C370 224 380 225 390 225C400 225 410 224 420 226C430 227 440 231 450 233C460 234 470 236 480 236C490 236 500 232 510 231C520 229 530 228 540 228C550 228 560 229 570 230C580 232 590 235 600 237C610 238 620 240 630 239C640 238 650 234 660 232C670 231 680 230 690 229C700 229 710 231 720 232C730 233 740 235 750 236C760 237 770 240 780 239C790 238 800 232 810 231C820 230 830 231 840 231C850 231 860 231 870 231C880 232 890 234 900 235C910 236 920 239 930 238C940 237 950 232 960 231C970 229 980 230 990 229C1000 229 1010 227 1020 228C1030 229 1040 233 1050 234C1060 236 1070 240 1080 239C1090 238 1100 231 1110 230C1120 228 1130 229 1140 229C1150 229 1160 227 1170 228C1180 229 1190 234 1200 235C1210 237 1220 239 1230 238C1240 237 1250 231 1260 230C1270 229 1280 232 1290 232C1300 233 1310 232 1320 233C1330 234 1340 236 1350 238C1360 241 1370 245 1380 245C1390 246 1400 242 1410 241C1420 241 1430 240 1440 241C1450 241 1460 241 1470 243C1480 245 1495 251 1500 253",
];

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
        {/* The bay seen from above: deep water at the top, waves washing down the sand towards you. */}
        <div className="sea" aria-hidden>
          <svg viewBox="0 0 1440 400" preserveAspectRatio="none">
            <defs>
              <linearGradient id="deep" x2="0" y2="1">
                <stop offset="0" style={{ stopColor: "var(--sea)", stopOpacity: 0.34 }} />
                <stop offset="1" style={{ stopColor: "var(--sea)", stopOpacity: 0.06 }} />
              </linearGradient>
              {/* Foam from above: noise tears the line's edges, a second thresholded noise opens holes in it. Static, so it rasterises once. */}
              <filter id="froth" x="-2%" y="-60%" width="104%" height="220%">
                <feTurbulence type="fractalNoise" baseFrequency="0.015 0.11" numOctaves="3" seed="4" result="n" />
                <feDisplacementMap in="SourceGraphic" in2="n" scale="12" xChannelSelector="R" yChannelSelector="G" result="d" />
                <feTurbulence type="fractalNoise" baseFrequency="0.05 0.3" numOctaves="2" seed="9" />
                <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 9 -3.9" result="holes" />
                <feComposite in="d" in2="holes" operator="in" />
              </filter>
            </defs>
            <path d={`${SHORE[0]}V-200H-60Z`} fill="url(#deep)" transform="translate(0 -30)" />
          </svg>
          {SHORE.map((d, i) => (
            <svg key={i} viewBox="0 0 1440 400" preserveAspectRatio="none" style={{ "--i": i } as React.CSSProperties}>
              <path d={`${d}V-200H-60Z`} />
              <g filter="url(#froth)">
                <path d={d} className="foam" />
                <path d={d} className="lace" />
              </g>
            </svg>
          ))}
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
