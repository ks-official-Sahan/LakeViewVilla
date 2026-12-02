import type { Metadata } from "next";
import SeoJsonLd from "@/components/SeoJsonLd";
import { SITE_URL } from "@/data/site";
import { Photo } from "@/components/site/photo";
import { Nearby } from "@/components/site/nearby";

export const metadata: Metadata = {
  title: "Things to Do in Tangalle — 12 Local Guides",
  description:
    "Guides to the best places near Tangalle, with distances from Lake View Villa Tangalle: beaches, lagoon kayaking, turtles, temples, bird watching and safaris.",
  alternates: { canonical: "/guides" },
  openGraph: {
    title: "Things to Do in Tangalle — 12 Local Guides | Lake View Villa Tangalle",
    description:
      "Beaches, turtles, temples and safaris near Tangalle, with distances and travel times from Lake View Villa Tangalle.",
    url: "/guides",
    images: ["/og"],
  },
};

export default function GuidesPage() {
  return (
    <>
      <SeoJsonLd
        breadcrumb={[
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Guides", url: `${SITE_URL}/guides` },
        ]}
      />
      <section className="wrap planks pt-10 pb-[clamp(4rem,9vw,8rem)]">
        <div className="col-span-12 lg:col-span-5">
          <h1 className="settle text-[clamp(1.75rem,4.4vw,4rem)]">Things to do in Tangalle</h1>
          <p className="lede soft mt-8">
            Twelve places worth the trip from Lake View Villa Tangalle, nearest first, with the
            road distance and drive time from our gate.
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
        <div className="col-span-12 lg:col-span-6 lg:col-start-7">
          <Nearby />
        </div>
      </section>
    </>
  );
}
