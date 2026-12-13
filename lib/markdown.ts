// Markdown versions of the main pages, served to clients that send
// "Accept: text/markdown" (see proxy.ts). Built from the same data as the
// HTML pages so the two cannot drift apart.
import { CALL_PHONE_TEXT, PHONE_TEXT, enquiryLink } from "@/lib/enquiry";
import { FAQ_ITEMS, DIRECTIONS, TOWN } from "@/data/copy";
import { ARTICLES } from "@/data/articles";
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
- Phone (calls): ${CALL_PHONE_TEXT}
- Email: ${PROPERTY.email}

## Directions

${DIRECTIONS.map((d, i) => `${i + 1}. ${d}`).join("\n")}

## In town

${TOWN.map(([place, km, time]) => `- ${place}: ${km} km, ${time}`).join("\n")}

## Nearby

${GUIDES.map((g) => `- [${g.place}](${SITE_URL}/guides/${g.slug}): ${g.distanceKm} km, ${g.drive}`).join("\n")}`;
}

function guides() {
  return `# Things to Do in Tangalle

Places worth the trip from Lake View Villa Tangalle, with distance and drive time from the villa.

${GUIDES.map((g) => `- [${g.place}](${SITE_URL}/guides/${g.slug}): ${g.distanceKm} km, ${g.drive}. ${g.description}`).join("\n")}

${book}`;
}

function blog() {
  return `# Tangalle Travel Blog

Articles from Lake View Villa Tangalle on planning a trip to Tangalle.

${ARTICLES.map((a) => `- [${a.label}](${SITE_URL}/${a.slug}): ${a.description}`).join("\n")}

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

function article(slug: string) {
  const a = ARTICLES.find((x) => x.slug === slug);
  if (!a) return null;
  return `# ${a.heading}

${a.intro}

${a.sections.map((s) => `## ${s.heading}\n\n${s.body.join("\n\n")}`).join("\n\n")}

## Common questions

${a.faq.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}
${a.sources ? `\n## Sources\n\n${a.sources.map((s) => `- [${s.name}](${s.url})`).join("\n")}\n` : ""}
${book}`;
}

/** llms.txt: the summary for AI assistants. Served at /llms.txt and as the home page's markdown. */
export function llmsTxt(): string {
  const o = PROPERTY.occupancy;
  const w = PROPERTY.wifi.speed_mbps;
  return `# Lake View Villa Tangalle

> A family-run villa on a quiet lagoon in Tangalle, Sri Lanka. Guests take the whole upper floor: ${o.bedrooms} air-conditioned king bedrooms, ${o.bathrooms} bathrooms, a kitchen and a balcony over the water. Sleeps ${o.max_guests}. The sea is about ${PROPERTY.location.nearest_beach_m} m away. Book by WhatsApp on ${PHONE_TEXT}.

## Facts

- Type: two-bedroom villa floor, booked as one unit; the host family lives downstairs
- Sleeps: ${o.max_guests} guests in ${o.bedrooms} bedrooms, each with a king bed, air conditioning and its own bathroom
- Wi-Fi: ${w} Mbps, all areas
- Meals: the family cooks rice and curry, grilled fish and breakfast on request
- Nearest beach: about ${PROPERTY.location.nearest_beach_m} m (the villa is on the lagoon, not beachfront)
- No swimming pool
- Parking: free, on site
- Pets: allowed
- Check-in: ${PROPERTY.faqs.checkin_time}
- Check-out: ${PROPERTY.faqs.checkout_time}
- Payment: cash, on departure
- Address: ${SITE_CONFIG.addressStreet}, Tangalle ${SITE_CONFIG.postalCode}, ${SITE_CONFIG.addressRegion}, Sri Lanka
- Coordinates: ${SITE_CONFIG.coordinates.lat}, ${SITE_CONFIG.coordinates.lng}

## Guest ratings

As of ${RATINGS_AS_OF}:

${LISTING_RATINGS.map((r) => `- [${r.platform}](${r.url}): ${formatScore(r)} from ${r.reviews} reviews`).join("\n")}

## Booking

Rates vary by dates and length of stay. The family answers on WhatsApp: [${PHONE_TEXT}](${wa}).

## Pages

- [Home](${SITE_URL}/): the villa at a glance
- [Stay](${SITE_URL}/stays): rooms, what is included and rates
- [Gallery](${SITE_URL}/gallery): photographs of the rooms, garden and lagoon
- [Find us](${SITE_URL}/visit): map, directions and contact
- [Questions](${SITE_URL}/faq): answers on booking, meals, transport and the area
- [Guides](${SITE_URL}/guides): ${GUIDES.length} places to visit from the villa
- [Blog](${SITE_URL}/blog): articles on planning a trip to Tangalle
${ARTICLES.map((a) => `- [${a.label}](${SITE_URL}/${a.slug}): ${a.description}`).join("\n")}

## Guides

${GUIDES.map((g) => `- [${g.place}](${SITE_URL}/guides/${g.slug}): ${g.distanceKm} km from the villa, ${g.drive}`).join("\n")}

## Listings

- [Booking.com](${LISTINGS.booking.url})
- [Airbnb](${LISTINGS.airbnb.url})
- [Google Maps](${GOOGLE_LISTING_URL})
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
  if (p === "/blog") return blog();
  if (p.startsWith("/guides/")) return guide(p.slice("/guides/".length));
  return article(p.slice(1));
}
