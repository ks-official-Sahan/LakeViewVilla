import { SITE_URL } from "@/data/site";
import type { Metadata } from "next";
import SeoJsonLd from "@/components/SeoJsonLd";
import { FAQ_ITEMS } from "@/data/content";
import { buildWhatsAppUrl } from "@/lib/utils";
import { FaqList } from "@/components/site/faq-list";

const TITLE = "Tangalle Villa FAQ — Bookings & Directions";
const DESCRIPTION =
  "Read our Tangalle villa FAQ. Find direct answers about booking Tangalle stays, Lake View Villa directions, A/C rooms, and local Sri Lankan attractions.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/faq" },
  openGraph: {
    title: `${TITLE} | Lake View Villa`,
    description: DESCRIPTION,
    url: `${SITE_URL}/faq`,
    type: "website",
    images: [
      { url: "/villa/optimized/drone_view_villa.webp", width: 1200, height: 630, alt: "Lake View Villa Tangalle" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | Lake View Villa`,
    description: DESCRIPTION,
    images: ["/villa/optimized/drone_view_villa.webp"],
  },
};

const ASK = buildWhatsAppUrl("Hello, I have a question about Lake View Villa Tangalle.");

export default function Page() {
  return (
    <>
      <SeoJsonLd
        breadcrumb={[
          { name: "Home", url: `${SITE_URL}/` },
          { name: "FAQ", url: `${SITE_URL}/faq` },
        ]}
        faq={FAQ_ITEMS.map((f) => ({ q: f.question, a: f.answer }))}
      />
      <section className="wrap planks pt-10 pb-[clamp(4rem,9vw,8rem)]">
        <div className="col-span-12 lg:col-span-5">
          <h1 className="settle text-[clamp(1.75rem,4vw,3.5rem)]">Questions guests ask</h1>
          <p className="lede soft mt-8">Not here? The family answers on WhatsApp.</p>
          <a href={ASK} target="_blank" rel="noopener noreferrer" className="btn btn-book mt-6">
            Ask a question on WhatsApp
          </a>
        </div>
        <div className="col-span-12 lg:col-span-6 lg:col-start-7">
          <FaqList items={FAQ_ITEMS} />
        </div>
      </section>
    </>
  );
}
