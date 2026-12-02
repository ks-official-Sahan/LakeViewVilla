import { SITE_URL } from "@/data/site";
import Link from "next/link";
import Script from "next/script";
export const metadata = {
  robots: { index: false, follow: true },
  title: "Lake View Villa — Instagram",
  description:
    "Our Instagram profile: photos and short videos from Lake View Villa.",
  alternates: {
    canonical: `${SITE_URL}/links/instagram`,
  },
};

export default function InstagramLinkPage() {
  const url = "https://www.instagram.com/lakeviewvillatangalle";
  return (
    <section className="wrap sec">
      <h1 className="text-[clamp(2rem,5vw,4rem)]">Lake View Villa — Instagram</h1>
      <p className="lede soft mt-6">Follow us for daily photos and guest moments.</p>

      <p>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-book mt-8"
          data-cta="outbound-instagram"
        >
          Open on Instagram
        </a>
      </p>

      <Link href="/" className="link mt-8 inline-block">
        ← Return to Lake View Villa
      </Link>

      <Script
        id="link-schema-ig"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          url: `${SITE_URL}/links/instagram`,
          name: "Lake View Villa — Instagram",
          mainEntity: { "@type": "Thing", sameAs: url },
        })}
      </Script>
    </section>
  );
}
