import { SITE_URL } from "@/data/site";
import type { Metadata } from "next";
import Image from "next/image";
import { PROPERTY } from "@/data/content";
import { breadcrumbSchema } from "@/lib/seo";
import { serializeJsonLd } from "@/lib/utils";

const DESCRIPTION =
  "View Tangalle villa photos of Lake View Villa Tangalle. Explore images of our serene lagoon views, comfortable A/C rooms, and beautiful natural surroundings.";

export const metadata: Metadata = {
  title: "Tangalle Villa Photos — Gallery",
  description: DESCRIPTION,
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: "Tangalle Villa Photos — Gallery | Lake View Villa Tangalle",
    description: DESCRIPTION,
    url: `${SITE_URL}/gallery`,
    type: "website",
    images: [
      {
        url: "/villa/optimized/drone_view_villa.webp",
        width: 1200,
        height: 630,
        alt: "Aerial view of the lagoon and villa at sunrise",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tangalle Villa Photos — Gallery | Lake View Villa Tangalle",
    description: DESCRIPTION,
    images: ["/villa/optimized/drone_view_villa.webp"],
  },
};

// Alt text from what the file name says the photograph shows.
const SUBJECTS: [RegExp, string][] = [
  [/bathroom/, "Bathroom"],
  [/cot/, "Baby cot in the bedroom"],
  [/room|new_img/, "Bedroom"],
  [/kitchen/, "Kitchen"],
  [/garden/, "Garden"],
  [/lake|drone/, "Tangalle lagoon"],
  [/beach/, "Beach near the villa"],
  [/dinning/, "Guests at dinner"],
  [/guests/, "Guests with the host family"],
  [/new_photo/, "Kayaking on the lagoon"],
  [/villa/, "The villa"],
];

const alt = (src: string) =>
  `${SUBJECTS.find(([re]) => re.test(src))?.[1] ?? "The villa"} at Lake View Villa Tangalle`;

export default function Page() {
  const images = PROPERTY.images_sample.map((s) => `/${s}`);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            breadcrumbSchema([
              { name: "Home", url: `${SITE_URL}/` },
              { name: "Gallery", url: `${SITE_URL}/gallery` },
            ])
          ),
        }}
      />
      <section className="wrap pt-10 pb-[clamp(4rem,9vw,8rem)]">
        <div className="planks">
          <h1 className="settle col-span-12 text-[clamp(1.75rem,4.6vw,4.25rem)] lg:col-span-8">The villa in photographs</h1>
          <p className="lede soft col-span-12 self-end lg:col-span-4">
            <span className="numeral text-numeral">{images.length}</span> photographs, all taken
            here by us and our guests. Select one to open it full size.
          </p>
        </div>
        {/* CSS columns keep each photograph's own shape; no script. */}
        <ul className="mt-12 columns-2 gap-(--plank) md:columns-3 xl:columns-4">
          {images.map((src, i) => (
            <li key={src} className="mb-(--plank) break-inside-avoid">
              <a href={src} target="_blank" rel="noopener noreferrer" className="photo block">
                <Image
                  src={src}
                  alt={alt(src)}
                  width={600}
                  height={800}
                  sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
                  priority={i < 4}
                  style={{ height: "auto" }}
                />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
