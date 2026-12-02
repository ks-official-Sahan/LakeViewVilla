import { SITE_URL } from "@/data/site";
import Link from "next/link";
import Script from "next/script";
export const metadata = {
  robots: { index: false, follow: true },
  title: "Lake View Villa — Booking.com",
  description:
    "Find Lake View Villa on Booking.com — availability, policies and reviews.",
  alternates: { canonical: `${SITE_URL}/links/booking` },
};

export default function BookingLinkPage() {
  const url = "https://www.booking.com/Pulse-81UlHU";
  return (
    <section className="wrap sec">
      <h1 className="text-[clamp(2rem,5vw,4rem)]">Lake View Villa — Booking.com</h1>
      <p className="lede soft mt-6">View availability and policies on Booking.com.</p>

      <p>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-book mt-8"
          data-cta="outbound-booking"
        >
          Open on Booking.com
        </a>
      </p>

      <Link href="/" className="link mt-8 inline-block">
        ← Return to Lake View Villa
      </Link>

      <Script
        id="link-schema-booking"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          url: `${SITE_URL}/links/booking`,
          name: "Lake View Villa — Booking.com",
          mainEntity: { "@type": "Thing", sameAs: url },
        })}
      </Script>
    </section>
  );
}
