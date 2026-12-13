// data/site.ts
// The one place the site URL is defined. Override per environment with NEXT_PUBLIC_SITE_URL.
import { LISTINGS } from "./listings.ts";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://lakeviewtangalle.com"
).replace(/\/$/, "");

export const SITE_CONFIG = {
  name: "Lake View Villa Tangalle",
  primaryDomain: SITE_URL,
  secondaryDomain: "https://www.lakeviewtangalle.com",
  // The pin on the Google Maps listing.
  coordinates: { lat: 6.0172641, lng: 80.7811815 },
  // googleMapsUrl: "https://maps.app.goo.gl/wRLkZBxMSvfhd2jZA",
  googleMapsUrl: `https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d495.97938788755994!2d80.7811559!3d6.0173643!3m2!1i1024!2i768
  ${"!4f120"}
  !3m3!1m2!1s0x3ae14aeebe76f1b5%3A0x9957864a0a20fbc9!2sLake%20View%20Villa%20Tangalle!5e0!3m2!1sen!2slk!4v1767751605090!5m2!1sen!2slk`,
  bookingDeepLink: "https://www.booking.com/Share-bP3aRsK",
  // Read it through lib/enquiry.ts (PHONE, PHONE_TEXT, enquiryLink), never from here.
  whatsappNumber: "+94701164056",
  // A second line for calls only (the number on the Google Business Profile). Not on WhatsApp as far as we know.
  callNumber: "+94717448391",
  // NEW: official address fragments used in schema
  addressStreet: "19/6 Julgahawalagoda, Kadurupokuna South",
  addressRegion: "Southern Province",
  postalCode: "82200",
  // NEW: sameAs graph for Organization/LodgingBusiness
  sameAs: [
    // The listings themselves, not the short share links.
    LISTINGS.booking.url,
    LISTINGS.airbnb.url,
    LISTINGS.instagram.url,
    "https://www.facebook.com/lakeviewvillatangalle",
    "https://www.facebook.com/p/Lake-view-Homestay-Tangalle-100064155182720/",
    "https://www.tripadvisor.com/Hotel_Review-g304142-d24052834-Reviews-Lake_View_Villa_tangalle-Tangalle_Southern_Province.html",
    "https://www.agoda.com/lake-view-h30642043/hotel/tangalle-lk.html",
    "https://www.expedia.com/Tangalle-Hotels-Lake-View-Homestay.h102927826.Hotel-Information",
    "https://www.hotels.com/ho3294690432/lake-view-homestay-tangalle-sri-lanka/",
    "https://www.trip.com/hotels/tangalle-hotel-detail-10066267/lake-view/",
    "https://www.airpaz.com/en/hotel/lake-view-tangalle123.3170402",
    "https://en.planetofhotels.com/sri-lanka/tangalle/lake-view-4065797",
  ],
} as const;

export const siteConfig = {
  name: SITE_CONFIG.name,
  url: SITE_CONFIG.primaryDomain,
  description:
    "Lake View Villa Tangalle is a family-hosted villa on a quiet lagoon in Tangalle, Sri Lanka. Guests take the whole upper floor: two air-conditioned king bedrooms, two bathrooms, a kitchen and a balcony over the water. Sleeps four.",
} as const;

export const SEO_CONFIG = {
  title: "Lake View Villa Tangalle | Private Lagoon Villa, Sri Lanka",
  description: siteConfig.description,
} as const;
