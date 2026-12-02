"use client";

import { useEffect } from "react";
import { GUIDES } from "@/data/guides";
import { LISTING_RATINGS, RATINGS_AS_OF, formatScore } from "@/data/ratings";
import { SITE_CONFIG, SITE_URL } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/utils";

const text = (value: unknown) => ({
  content: [{ type: "text", text: typeof value === "string" ? value : JSON.stringify(value) }],
});

// WebMCP: offers the site's real actions to in-browser AI agents. Does
// nothing in browsers without navigator.modelContext.
export function WebMcp() {
  useEffect(() => {
    const mc = (navigator as any).modelContext;
    if (!mc?.registerTool) return;
    const controller = new AbortController();
    const register = (tool: object) => {
      try {
        mc.registerTool(tool, { signal: controller.signal });
      } catch {
        // The API is experimental; a failed registration must not break the page.
      }
    };

    register({
      name: "get_villa_facts",
      description:
        "Get key facts about Lake View Villa Tangalle: address, coordinates, capacity, check-in and check-out, and guest ratings.",
      inputSchema: { type: "object", properties: {} },
      execute: async () =>
        text({
          name: SITE_CONFIG.name,
          address: `${SITE_CONFIG.addressStreet}, Tangalle ${SITE_CONFIG.postalCode}, Sri Lanka`,
          coordinates: SITE_CONFIG.coordinates,
          sleeps: 4,
          bedrooms: 2,
          checkIn: "24 hours, with advance notice of arrival time",
          checkOut: "by 11:00",
          ratingsAsOf: RATINGS_AS_OF,
          ratings: LISTING_RATINGS.map((r) => ({
            platform: r.platform,
            score: formatScore(r),
            reviews: r.reviews,
          })),
        }),
    });

    register({
      name: "list_nearby_guides",
      description:
        "List guides to places near the villa, with distance and drive time from the villa.",
      inputSchema: { type: "object", properties: {} },
      execute: async () =>
        text(
          GUIDES.map((g) => ({
            place: g.place,
            distanceKm: g.distanceKm,
            drive: g.drive,
            url: `${SITE_URL}/guides/${g.slug}`,
          }))
        ),
    });

    register({
      name: "create_whatsapp_enquiry_link",
      description:
        "Build a WhatsApp link that starts a booking enquiry with the hosts. Returns the link; the person must open it and send the message themselves.",
      inputSchema: {
        type: "object",
        properties: {
          name: { type: "string", description: "Guest's name" },
          checkIn: { type: "string", description: "Check-in date, YYYY-MM-DD" },
          checkOut: { type: "string", description: "Check-out date, YYYY-MM-DD" },
          guests: { type: "integer", minimum: 1, maximum: 4 },
          message: { type: "string", description: "Optional extra request" },
        },
        required: ["checkIn", "checkOut", "guests"],
      },
      execute: async (input: any) => {
        const guests = Number(input?.guests);
        if (!input?.checkIn || !input?.checkOut || !(guests >= 1 && guests <= 4))
          return text("checkIn, checkOut and guests (1 to 4) are required.");
        const lines = [
          "Hi! I'd like to enquire about a stay at Lake View Villa Tangalle.",
          input.name && `Name: ${input.name}`,
          `Check-in: ${input.checkIn}`,
          `Check-out: ${input.checkOut}`,
          `Guests: ${guests}`,
          input.message && `Message: ${input.message}`,
        ].filter(Boolean);
        return text(buildWhatsAppUrl(SITE_CONFIG.whatsappNumber, lines.join("\n")));
      },
    });

    return () => controller.abort();
  }, []);

  return null;
}
