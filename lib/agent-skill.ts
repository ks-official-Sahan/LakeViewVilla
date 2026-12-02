// The one agent skill this site publishes (Agent Skills Discovery v0.2.0).
// It only describes things an agent can really do here: read facts and start
// a WhatsApp enquiry. The index digest is computed from this same string.
import { PROPERTY } from "@/data/property";
import { enquiryLink } from "@/lib/enquiry";
import { SITE_CONFIG, SITE_URL } from "@/data/site";

export const SKILL_NAME = "lake-view-villa-enquiry";
export const SKILL_DESCRIPTION =
  "Look up facts about Lake View Villa Tangalle (location, rooms, ratings, nearby places) and start a booking enquiry over WhatsApp.";

export const SKILL_MD = `---
name: ${SKILL_NAME}
description: ${SKILL_DESCRIPTION}
---

# Lake View Villa Tangalle: facts and booking enquiries

${SITE_CONFIG.name} is a villa with ${PROPERTY.occupancy.bedrooms} bedrooms on the lagoon in Tangalle, Sri Lanka. It sleeps ${PROPERTY.occupancy.max_guests}.

## Getting facts

- Summary for agents: ${SITE_URL}/llms.txt
- Any main page as markdown: request it with the header \`Accept: text/markdown\`. This works for \`/\`, \`/stays\`, \`/faq\`, \`/visit\`, \`/guides\` and \`/guides/<slug>\`.
- All pages: ${SITE_URL}/sitemap.xml

Quote ratings with their platform and date, as the pages do. Do not state a nightly price: rates vary by date and are given on request.

## Starting a booking enquiry

There is no online booking form or API. Bookings are arranged with the hosts over WhatsApp.

1. Collect the guest's name, check-in date, check-out date and number of guests (1 to 4).
2. Build a WhatsApp link: \`${enquiryLink()}?text=<url-encoded message>\`
3. Give the link to the person to open and send. Do not send messages on their behalf without their say-so.

The villa is also listed on Booking.com and Airbnb; links are in llms.txt.
`;
