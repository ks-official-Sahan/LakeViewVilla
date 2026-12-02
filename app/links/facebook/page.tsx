import { SITE_URL } from "@/data/site";
import Link from "next/link";
import Script from "next/script";
export const metadata = {
  robots: { index: false, follow: true },
  title: "Lake View Villa — Facebook",
  description:
    "Lake View Villa on Facebook — posts, reviews and community updates.",
  alternates: { canonical: `${SITE_URL}/links/facebook` },
};

export default function FacebookLinkPage() {
  const url = "https://www.facebook.com/share/17M3VXHKbZ/?mibextid=wwXIfr";
  return (
    <section className="wrap sec">
      <h1 className="text-[clamp(2rem,5vw,4rem)]">Lake View Villa — Facebook</h1>
      <p className="lede soft mt-6">Visit our Facebook page for reviews and event announcements.</p>

      <p>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-book mt-8"
          data-cta="outbound-facebook"
        >
          Open on Facebook
        </a>
      </p>

      <Link href="/" className="link mt-8 inline-block">
        ← Return to Lake View Villa
      </Link>

      <Script
        id="link-schema-fb"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          url: `${SITE_URL}/links/facebook`,
          name: "Lake View Villa — Facebook",
          mainEntity: { "@type": "Thing", sameAs: url },
        })}
      </Script>
    </section>
  );
}
