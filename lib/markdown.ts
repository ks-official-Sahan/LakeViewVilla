// Markdown versions of the main pages, served to clients that send
// "Accept: text/markdown" (see proxy.ts). Built from the same data as the
// HTML pages so the two cannot drift apart.
import { FAQ_ITEMS, DIRECTIONS } from "@/data/copy";
import { GUIDES } from "@/data/guides";
import { PROPERTY } from "@/data/property";
import { LISTING_RATINGS, RATINGS_AS_OF, formatScore } from "@/data/ratings";
import { GUEST_REVIEWS } from "@/data/reviews";
import { SITE_CONFIG, SITE_URL } from "@/data/site";

const wa = `https://wa.me/${SITE_CONFIG.whatsappNumber.replace(/\D/g, "")}`;

const book = `## Booking

Message us on WhatsApp for the best rate: ${wa} (${SITE_CONFIG.whatsappNumberText}).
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

A two-bedroom villa on the lagoon in Tangalle, Sri Lanka. Sleeps ${PROPERTY.occupancy.max_guests} in ${PROPERTY.occupancy.bedrooms} air-conditioned bedrooms with ${PROPERTY.occupancy.bathrooms} bathrooms.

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
- Google Maps: https://www.google.com/maps?cid=11049447863332436937
- WhatsApp: ${SITE_CONFIG.whatsappNumberText}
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

/** Markdown for a site path, or null when the path has no markdown version. */
export function markdownFor(path: string): string | null {
  const p = path.replace(/\/+$/, "") || "/";
  if (p === "/faq") return faq();
  if (p === "/stays") return stays();
  if (p === "/visit") return visit();
  if (p === "/guides") return guides();
  if (p.startsWith("/guides/")) return guide(p.slice("/guides/".length));
  return null;
}
