// Markdown versions of the main pages, served to clients that send
// "Accept: text/markdown" (see proxy.ts). Built from the same data as the
// HTML pages so the two cannot drift apart.
import { PHONE_TEXT, enquiryLink } from "@/lib/enquiry";
import { FAQ_ITEMS, DIRECTIONS } from "@/data/copy";
import { GUIDES } from "@/data/guides";
import { PROPERTY } from "@/data/property";
import { GOOGLE_LISTING_URL, LISTING_RATINGS, RATINGS_AS_OF, formatScore } from "@/data/ratings";
import { LISTINGS } from "@/data/listings";
import { GUEST_REVIEWS } from "@/data/reviews";
import { SITE_CONFIG, SITE_URL } from "@/data/site";

const wa = enquiryLink();

const book = `## Booking

Message us on WhatsApp for the best rate: ${wa} (${PHONE_TEXT}).
Stays and rates: ${SITE_URL}/stays`;

const ratings = `## Guest ratings (as of ${RATINGS_AS_OF})

${LISTING_RATINGS.map((r) => `- ${r.platform}: ${formatScore(r)} from ${r.reviews} reviews (${r.url})`).join("\n")}`;

function faq() {
  return `# Lake View Villa Tangalle: Frequently Asked Questions

${FAQ_ITEMS.map((f) => `## ${f.question}\n\n${f.answer}`).join("\n\n")}

${book}`;
}

function stays() {
  return `# Stays and Rates at Lake View Villa Tangalle

A villa on the lagoon in Tangalle, Sri Lanka. Sleeps ${PROPERTY.occupancy.max_guests} in ${PROPERTY.occupancy.bedrooms} air-conditioned bedrooms with ${PROPERTY.occupancy.bathrooms} bathrooms.

## Rooms

${PROPERTY.accommodation_types.map((r) => `- ${r.name}: sleeps ${r.sleeps}, 1 king bed`).join("\n")}

## Rates

Rates vary by dates and length of stay. Message us on WhatsApp for the current rate.

- Check-in: available 24 hours, with advance notice of arrival time
- Check-out: by 11:00

${ratings}

## What guests say

${GUEST_REVIEWS.map((v) => `> ${v.text}\n> — ${v.author}${v.from ? `, ${v.from}` : ""} (${v.platform})`).join("\n\n")}

${book}`;
}

function visit() {
  return `# Location and Directions: Lake View Villa Tangalle

- Address: ${SITE_CONFIG.addressStreet}, Tangalle ${SITE_CONFIG.postalCode}, ${SITE_CONFIG.addressRegion}, Sri Lanka
- Coordinates: ${SITE_CONFIG.coordinates.lat}, ${SITE_CONFIG.coordinates.lng}
- Google Maps: ${GOOGLE_LISTING_URL}
- WhatsApp: ${PHONE_TEXT}
- Email: ${PROPERTY.email}

## Directions

${DIRECTIONS.map((d, i) => `${i + 1}. ${d}`).join("\n")}

## Nearby

${GUIDES.map((g) => `- [${g.place}](${SITE_URL}/guides/${g.slug}): ${g.distanceKm} km, ${g.drive}`).join("\n")}`;
}

function guides() {
  return `# Things to Do in Tangalle

Places worth the trip from Lake View Villa Tangalle, with distance and drive time from the villa.

${GUIDES.map((g) => `- [${g.place}](${SITE_URL}/guides/${g.slug}): ${g.distanceKm} km, ${g.drive}. ${g.description}`).join("\n")}

${book}`;
}

function guide(slug: string) {
  const g = GUIDES.find((x) => x.slug === slug);
  if (!g) return null;
  return `# ${g.title}

${g.distanceKm} km from Lake View Villa Tangalle, ${g.drive}.

${g.intro}

${g.sections.map((s) => `## ${s.heading}\n\n${s.body}`).join("\n\n")}

## Tips

${g.tips.map((t) => `- ${t}`).join("\n")}

## Common questions

${g.faq.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}

${book}`;
}

/** llms.txt: the summary for AI assistants. Served at /llms.txt and as the home page's markdown. */
export function llmsTxt(): string {
  const o = PROPERTY.occupancy;
  return `# Lake View Villa Tangalle

> Lake View Villa Tangalle is a private villa accommodation that helps vacationers and travelers experience tranquility on a serene lagoon in Tangalle, Sri Lanka, offering modern comforts and easy access to beaches.

## What is Lake View Villa Tangalle?

Lake View Villa Tangalle is a private vacation rental and lodging business that helps travelers relax and recharge. Located on a serene lagoon in Tangalle, Sri Lanka, it offers panoramic lake views, comfortable A/C bedrooms, fast Wi-Fi, and personalized chef services. Our villa provides a peaceful retreat while being minutes away from beautiful beaches like Goyambokka and Silent Beach, giving guests an unforgettable Sri Lankan coastal experience.

## Core Features

- Panoramic lagoon views: Enjoy breathtaking, uninterrupted views of the Tangalle lagoon right from the property.
- A/C Bedrooms: Comfortable, air-conditioned rooms designed for restful sleep in the tropical climate.
- Fast Wi-Fi (~50+ Mbps): Reliable internet access for staying connected or remote working.
- Chef on request: Personalized dining experiences with delicious local and international cuisine.
- Close to nature and beaches: Minutes away from Rekawa turtle beach, Hummanaya blowhole, and pristine sandy beaches.

## Who Uses Lake View Villa Tangalle?

Vacationers, couples seeking a romantic getaway, families looking for a private retreat, and remote workers looking for a peaceful workation in Sri Lanka.

## Guest Ratings

As of ${RATINGS_AS_OF}, guests rate ${SITE_CONFIG.name}:

${LISTING_RATINGS.map((r) => `- ${r.platform}: ${formatScore(r)} from ${r.reviews} reviews`).join("\n")}

## Location and Contact

- Address: ${SITE_CONFIG.addressStreet}, Tangalle ${SITE_CONFIG.postalCode}, ${SITE_CONFIG.addressRegion}, Sri Lanka
- Coordinates: ${SITE_CONFIG.coordinates.lat}, ${SITE_CONFIG.coordinates.lng}
- WhatsApp: ${PHONE_TEXT}
- Check-in: available ${PROPERTY.faqs.checkin_time}
- Check-out: ${PROPERTY.faqs.checkout_time}
- Nearest beach: about ${PROPERTY.location.nearest_beach_m} m (the villa is on the lagoon, not beachfront)
- No swimming pool
- ${o.bedrooms} air-conditioned bedrooms, each with a king bed; sleeps ${o.max_guests}

## Pricing

Contact us directly via WhatsApp for the best available rates and instant confirmation. Rates vary by dates and length of stay.

## Links

- Homepage: ${SITE_URL}
${["gallery", "stays", "faq", "visit", "guides"].map((p) => `- ${p[0].toUpperCase()}${p.slice(1)}: ${SITE_URL}/${p}`).join("\n")}
${GUIDES.map((g) => `- ${g.place} (${g.distanceKm} km): ${SITE_URL}/guides/${g.slug}`).join("\n")}
- Booking.com: ${LISTINGS.booking.url}
- Airbnb: ${LISTINGS.airbnb.url}
- Google Maps: ${GOOGLE_LISTING_URL}
`;
}

/** Markdown for a site path, or null when the path has no markdown version. */
export function markdownFor(path: string): string | null {
  const p = path.replace(/\/+$/, "") || "/";
  if (p === "/") return llmsTxt();
  if (p === "/faq") return faq();
  if (p === "/stays") return stays();
  if (p === "/visit") return visit();
  if (p === "/guides") return guides();
  if (p.startsWith("/guides/")) return guide(p.slice("/guides/".length));
  return null;
}
