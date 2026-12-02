import { SITE_URL } from "@/data/site";
import Link from "next/link";
import Script from "next/script";
export const metadata = {
  robots: { index: false, follow: true },
  title: "Lake View Villa — Airbnb listing",
  description:
    "Official Airbnb listing for Lake View Villa Tangalle. Click through to view booking availability and photos on Airbnb.",
  alternates: { canonical: `${SITE_URL}/links/airbnb` },
};

export default function AirbnbLinkPage() {
  const url = "https://www.airbnb.com/l/CfK96vPd";
  return (
    <section className="wrap sec">
      <h1 className="text-[clamp(2rem,5vw,4rem)]">Lake View Villa — Airbnb listing</h1>
      <p className="lede soft mt-6">
        View our official Airbnb listing for availability, reviews and booking
        options.
      </p>

      <p>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-book mt-8"
          data-cta="outbound-airbnb"
        >
          Open on Airbnb
        </a>
      </p>

      <p className="text-sm text-slate-600">
        If you prefer, message us directly for best rates and immediate
        confirmation.
      </p>

      <Link href="/" className="link mt-8 inline-block">
        ← Return to Lake View Villa
      </Link>

      <Script
        id="link-schema"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          url: `${SITE_URL}/links/airbnb`,
          name: "Lake View Villa — Airbnb listing",
          mainEntity: {
            "@type": "Thing",
            sameAs: url,
          },
        })}
      </Script>
    </section>
  );
}
