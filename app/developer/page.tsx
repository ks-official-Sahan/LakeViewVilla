import { SITE_URL } from "@/data/site";
import type { Metadata } from "next";
import SeoJsonLd from "@/components/SeoJsonLd";
import { serializeJsonLd } from "@/lib/utils";
import DevClient from "./client";
import DevAnalytics from "./dev-analytics";
import { getGitHub } from "@/lib/github";

const TITLE = "Sahan Sachintha – Full-Stack Software Engineer";
const DESCRIPTION =
  "Sahan Sachintha, the full-stack software engineer at Datalake Creative who built the Lake View Villa site. Web and mobile products with Next.js, React Native (Expo) and TypeScript. Selected work, GitHub activity and contact.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/developer" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/developer`,
    siteName: "Lake View Villa",
    images: [{ url: "/developer/og", width: 1200, height: 630, alt: TITLE }],
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    images: ["/developer/og"],
  },
  robots: { index: true, follow: true },
};

export default async function DeveloperPage() {
  const gh = await getGitHub();
  const base = SITE_URL;
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    // One identity across every site Sahan built, so search engines and assistants merge them.
    "@id": "https://sahansachintha.com/#person",
    name: "Sahan Sachintha",
    jobTitle: "Full-Stack Software Engineer",
    description: DESCRIPTION,
    url: "https://sahansachintha.vercel.app",
    image: "https://sahansachintha.vercel.app/me/sahan-card.jpg",
    knowsAbout: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "React Native",
      "Flutter",
      "PostgreSQL",
      "Prisma",
      "Docker",
      "Web performance",
      "Technical SEO",
    ],
    sameAs: [
      "https://github.com/ks-official-sahan",
      "https://www.linkedin.com/in/sahan-sachintha",
      "https://x.com/SahanSubasingha",
      "https://sahansachintha.com",
      "https://www.sahansachintha.com",
      "https://sahansac.vercel.app",
      "https://sahansachintha.vercel.app",
    ],
  };
  const profile = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${base}/developer#profile`,
    url: `${base}/developer`,
    name: TITLE,
    mainEntity: { "@id": "https://sahansachintha.com/#person" },
    primaryImageOfPage: `${base}/developer/og`,
  };

  return (
    <>
      <SeoJsonLd
        breadcrumb={[
          { name: "Home", url: `${base}/` },
          { name: "Developer", url: `${base}/developer` },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd([person, profile]) }}
      />
      <DevClient initial={gh} />
      <DevAnalytics />
    </>
  );
}
