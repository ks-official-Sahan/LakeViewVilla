import { SITE_URL } from "@/data/site";
// app/stays/page.tsx (server component)
import type { Metadata } from "next";
import { getListingData } from "@/lib/google-reviews";
import SeoJsonLd from "@/components/SeoJsonLd";
import StaysPage from "./client";

export const metadata: Metadata = {
  title: "Tangalle Accommodation — Stays & Rates",
  description: "Book Tangalle accommodation at Lake View Villa. Check rates and reserve your private room in Tangalle. Perfect for a serene lagoon getaway in Sri Lanka.",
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
    description: "Book Tangalle accommodation at Lake View Villa. Check rates and reserve your private room in Tangalle. Perfect for a serene lagoon getaway in Sri Lanka.",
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
      <StaysPage listing={listing} />
    </>
  );
}
