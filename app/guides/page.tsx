import Link from "next/link";
import { pageMeta } from "@/lib/metadata";
import { GUIDES } from "@/data/guides";
import { serializeJsonLd } from "@/lib/utils";
import SeoJsonLd from "@/components/SeoJsonLd";
import { SITE_URL } from "@/data/site";
import { Photo } from "@/components/site/photo";
import { Nearby } from "@/components/site/nearby";
import { PageHead } from "@/components/site/page-head";

export const metadata = pageMeta({
  title: `Things to Do in Tangalle — ${GUIDES.length} Local Guides`,
  description:
    "Guides to the best places near Tangalle, with distances from Lake View Villa Tangalle: beaches, lagoon kayaking, turtles, temples, bird watching and safaris.",
  path: "/guides",
  keywords: ["things to do in Tangalle", "best things to do in Tangalle", "Tangalle day trips", "places to visit near Tangalle"],
});

const km = (slug: string) => GUIDES.find((g) => g.slug === slug)!.distanceKm;

export default function GuidesPage() {
  return (
    <>
      <SeoJsonLd
        breadcrumb={[
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Guides", url: `${SITE_URL}/guides` },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Things to do in Tangalle",
            itemListElement: [...GUIDES]
              .sort((a, b) => a.distanceKm - b.distanceKm)
              .map((g, i) => ({ "@type": "ListItem", position: i + 1, name: g.place, url: `${SITE_URL}/guides/${g.slug}` })),
          }),
        }}
      />
      <PageHead
        here="Guides"
        title="Things to do in Tangalle"
        aside={
          <p className="soft">
            Planning the whole trip? The{" "}
            <Link className="link" href="/blog">blog</Link> covers the best months to come, a
            three-day itinerary and Tangalle with children.
          </p>
        }
      >
        <p className="lede soft">
          Twelve places worth the trip from Lake View Villa Tangalle, nearest first, with the road
          distance and drive time from our gate.
        </p>
      </PageHead>
      <section className="wrap planks pb-[clamp(4rem,9vw,8rem)]">
        <div className="col-span-12 lg:col-span-5">
          <h2>The best things to do in Tangalle</h2>
          <p className="soft mt-6">
            Swim at Goyambokka Beach, the calmest cove near town. Kayak through the mangroves on
            Tangalle lagoon. Watch sea turtles nest at Rekawa after dark. Head west along the coast
            road for Hummanaya Blowhole, the sandbar walk to Blue Beach Island and the surf at
            Hiriketiya, all in one half-day. Inland, climb Mulkirigala Rock Temple or go
            birdwatching at Kalametiya. For a full day out, take a safari to Udawalawe for elephants
            or Yala for leopards.
          </p>
          <p className="soft mt-6">
            The nearest swim is Goyambokka Beach, {km("goyambokka-beach")} km away. West along the
            coast road, Hummanaya Blowhole, Blue Beach Island and the surf bay at Hiriketiya fit
            into one half-day. East are the nesting turtles at Rekawa and the birds of Kalametiya.
            Inland, Mulkirigala Rock Temple is a morning climb, and Yala and Udawalawe national
            parks are safari day trips.
          </p>
          <Photo
            name="beach_img_01"
            alt="Swimmers in the sheltered bay at Goyambokka Beach"
            sizes="(min-width: 1024px) 40vw, 100vw"
            priority
            className="launch mt-10 aspect-[4/3]"
          />
          <Photo
            name="new_photo_2025_11_16_10_46_39_2"
            alt="Kayaks under mangrove branches on Tangalle lagoon"
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="mt-(--plank) hidden aspect-[4/3] lg:block"
          />
        </div>
        <div className="order-first col-span-12 mb-12 lg:order-none lg:col-span-6 lg:col-start-7 lg:mb-0">
          <Nearby />
        </div>
      </section>
    </>
  );
}
