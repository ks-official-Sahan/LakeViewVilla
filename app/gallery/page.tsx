import { SITE_URL } from "@/data/site";
import { pageMeta } from "@/lib/metadata";
import Image from "next/image";
import { PROPERTY } from "@/data/content";
import { breadcrumbSchema } from "@/lib/seo";
import { PageHead } from "@/components/site/page-head";
import { serializeJsonLd } from "@/lib/utils";

const DESCRIPTION =
  "View Tangalle villa photos of Lake View Villa Tangalle. Explore images of our serene lagoon views, comfortable A/C rooms, and beautiful natural surroundings.";

export const metadata = pageMeta({
  title: "Tangalle Villa Photos — Gallery",
  description: DESCRIPTION,
  path: "/gallery",
  keywords: ["Tangalle villa photos", "Lake View Villa Tangalle photos", "villa Tangalle lagoon photos"],
});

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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd({
            "@context": "https://schema.org",
            "@type": "ImageGallery",
            name: "Lake View Villa Tangalle in photographs",
            url: `${SITE_URL}/gallery`,
            image: images.map((src) => ({
              "@type": "ImageObject",
              contentUrl: `${SITE_URL}${src}`,
              caption: alt(src),
              creditText: PROPERTY.name,
            })),
          }),
        }}
      />
      <PageHead
        here="Gallery"
        long
        title="The villa and Tangalle lagoon in photographs"
        aside={
          <p className="soft">
            <span className="numeral block text-6xl leading-none text-numeral">{images.length}</span>
            photographs. Select one to open it full size.
          </p>
        }
      >
        <p className="lede soft">
          All taken here by us and our guests: the two bedrooms and their bathrooms, the kitchen,
          the balcony and terrace, the garden and the lagoon, with a few of the beach, the kayaks
          and dinner with guests.
        </p>
      </PageHead>
      <section className="wrap pb-[clamp(4rem,9vw,8rem)]">
        {/* CSS columns keep each photograph's own shape; no script. */}
        <ul className="columns-2 gap-(--plank) md:columns-3 xl:columns-4">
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
