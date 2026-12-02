"use client";

import dynamic from "next/dynamic";
import type { ListingData } from "@/lib/google-reviews";
import { GuestReviews } from "@/components/sections/listing-ratings";

// IMPORTANT: dynamic() expects a default export.
// Return `{ default: m.NamedExport }` to satisfy the typing.
const ExperiencesReel = dynamic(
  () =>
    import("@/components/sections/experiences-reel").then((m) => ({
      default: m.ExperiencesReel,
    })),
  { loading: () => null }
);
const GalleryTeaser = dynamic(
  () =>
    import("@/components/sections/gallery-teaser").then((m) => ({
      default: m.GalleryTeaser,
    })),
  { loading: () => null }
);
const FacilitiesSection = dynamic(
  () =>
    import("@/components/sections/facilities").then((m) => ({
      default: m.default,
    })),
  { loading: () => null }
);
const StaysTeaser = dynamic(
  () =>
    import("@/components/sections/stays-teaser").then((m) => ({
      default: m.StaysTeaser,
    })),
  { loading: () => null }
);
const MapDirections = dynamic(
  () =>
    import("@/components/sections/map-directions").then((m) => ({
      default: m.MapDirections,
    })),
  { loading: () => null }
);
const ValuesSection = dynamic(
  () =>
    import("@/components/sections/values").then((m) => ({
      default: m.ValuesSection,
    })),
  { loading: () => null }
);
const FAQ = dynamic(
  () =>
    import("@/components/sections/faq").then((m) => ({
      default: m.FAQ,
    })),
  { loading: () => null }
);

// Sections are server-rendered so crawlers and AI assistants that don't run
// JavaScript still get the text; dynamic() only splits their client code.
export function BelowFold({ listing }: { listing: ListingData }) {
  return (
    <>
      <ExperiencesReel />
      <GalleryTeaser />
      <FacilitiesSection />
      <StaysTeaser listing={listing} />
      <div className="container mx-auto px-4 py-20">
        <GuestReviews listing={listing} />
      </div>
      <MapDirections />
      <ValuesSection />
      <FAQ />
    </>
  );
}
