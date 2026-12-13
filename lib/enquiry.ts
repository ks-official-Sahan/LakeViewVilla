// Enquiry: how a guest reaches the hosts. This module alone knows the phone number,
// the wording of each opening message and the WhatsApp link format.
// Clicks are counted once, by the page-wide listener in components/analytics/marketing-pixels.tsx;
// callers must not track them again.
import { SITE_CONFIG } from "../data/site.ts";

const NAME = SITE_CONFIG.name;

/** The one phone number, digits only. NEXT_PUBLIC_WHATSAPP may override it per environment. */
const DIGITS = (process.env.NEXT_PUBLIC_WHATSAPP || SITE_CONFIG.whatsappNumber).replace(/\D/g, "");

/** For tel: links and structured data: +94701164056 */
export const PHONE = `+${DIGITS}`;

/** For people to read: +94 70 116 4056 */
export const PHONE_TEXT = readable(DIGITS);

/** The second number, for calls only: every WhatsApp link stays on PHONE. */
const CALL_DIGITS = SITE_CONFIG.callNumber.replace(/\D/g, "");
export const CALL_PHONE = `+${CALL_DIGITS}`;
export const CALL_PHONE_TEXT = readable(CALL_DIGITS);

function readable(digits: string) {
  return digits.replace(/^(\d{2})(\d{2})(\d{3})(\d{4})$/, "+$1 $2 $3 $4").replace(/^(?!\+)/, "+");
}

export type Enquiry =
  | { about: "availability" }
  | { about: "dates"; arrive: string; leave: string; guests: number }
  | { about: "question" }
  | { about: "directions" }
  | { about: "place"; place: string }
  | { about: "stay"; checkIn: string; checkOut: string; guests: number; name?: string; note?: string };

const nice = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

/** The message the hosts receive. */
export function enquiryMessage(e: Enquiry): string {
  switch (e.about) {
    case "availability":
      return `Hello, I would like to check availability at ${NAME}.`;
    case "dates": {
      const who = `${e.guests} guest${e.guests === 1 ? "" : "s"}`;
      return e.arrive && e.leave
        ? `Hello, is ${NAME} free from ${nice(e.arrive)} to ${nice(e.leave)} for ${who}?`
        : `Hello, I would like to check availability at ${NAME} for ${who}.`;
    }
    case "question":
      return `Hello, I have a question about ${NAME}.`;
    case "directions":
      return `Hello, I need directions to ${NAME}. Could you share the exact pin?`;
    case "place":
      return `Hello, I would like to stay at ${NAME} and visit ${e.place}.`;
    case "stay":
      return [
        `Hi! I'd like to enquire about a stay at ${NAME}.`,
        e.name && `Name: ${e.name}`,
        `Check-in: ${e.checkIn}`,
        `Check-out: ${e.checkOut}`,
        `Guests: ${e.guests}`,
        e.note && `Message: ${e.note}`,
      ]
        .filter(Boolean)
        .join("\n");
  }
}

/** A WhatsApp link that opens a chat with the hosts. With no enquiry, the chat opens empty. */
export function enquiryLink(e?: Enquiry): string {
  const base = `https://wa.me/${DIGITS}`;
  return e ? `${base}?text=${encodeURIComponent(enquiryMessage(e))}` : base;
}
