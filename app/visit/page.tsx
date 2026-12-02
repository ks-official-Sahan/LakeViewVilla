import { SITE_URL } from "@/data/site";
import type { Metadata } from "next";
import SeoJsonLd from "@/components/SeoJsonLd";
import VisitPage from "./client";

export const metadata: Metadata = {
  title: "Location & Directions — How to Find Us in Tangalle",
  description: "Directions to Lake View Villa Tangalle, our map location near Goyambokka Beach, and how to contact us by WhatsApp, phone or email.",
  alternates: { canonical: "/visit" },
  openGraph: {
    title: "Location & Directions — How to Find Us in Tangalle | Lake View Villa",
    description: "Directions to Lake View Villa Tangalle, our map location near Goyambokka Beach, and how to contact us by WhatsApp, phone or email.",
    url: `${SITE_URL}/visit`,
    type: "website",
    images: [
      {
        url: "/villa/optimized/drone_view_villa.webp",
        width: 1200,
        height: 630,
        alt: "Lake View Villa Tangalle",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Location & Directions — How to Find Us in Tangalle | Lake View Villa",
    description: "Directions to Lake View Villa Tangalle, our map location near Goyambokka Beach, and how to contact us by WhatsApp, phone or email.",
    images: ["/villa/optimized/drone_view_villa.webp"],
  },
};

export default function Page() {
  return (
    <>
      <SeoJsonLd
        breadcrumb={[
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Visit", url: `${SITE_URL}/visit` },
        ]}
      />
      <VisitPage />
    </>
  );
}
