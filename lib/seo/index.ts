// JSON-LD for the whole site: the site, the organisation and the villa, as one graph.
// The root layout renders it once; pages add only their own breadcrumb, questions and article.
import type { BreadcrumbList, WithContext } from "schema-dts";
import { SITE_CONFIG, siteConfig } from "@/data/site";
import { PROPERTY } from "@/data/property";
import { GOOGLE_LISTING_URL } from "@/data/ratings";
import { CALL_PHONE, PHONE } from "@/lib/enquiry";

export const ORGANIZATION_ID = `${siteConfig.url}/#organization`;

// Some booking sites list the villa under this name.
const ALSO_KNOWN_AS = "Lake View Homestay Tangalle";

// Every profile of the villa elsewhere, so search engines read them as one place.
const SAME_AS = [GOOGLE_LISTING_URL, ...SITE_CONFIG.sameAs];

const photo = (name: string) => `${siteConfig.url}/villa/optimized/${name}.webp`;

// Names are the ones Google's vacation-rental markup accepts; it ignores any other.
// Only what the pages state: no television, dryer or beach access is claimed.
const amenity = (name: string, value: boolean | string = true) => ({
  "@type": "LocationFeatureSpecification",
  name,
  value,
});

export function siteGraph() {
  const o = PROPERTY.occupancy;
  const guests = { "@type": "QuantitativeValue", value: o.max_guests, unitCode: "C62" };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        alternateName: ALSO_KNOWN_AS,
        description: siteConfig.description,
        inLanguage: "en",
        publisher: { "@id": ORGANIZATION_ID },
      },
      {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: siteConfig.name,
        alternateName: ALSO_KNOWN_AS,
        url: siteConfig.url,
        logo: `${siteConfig.url}/apple-icon.png`,
        sameAs: SAME_AS,
        contactPoint: {
          "@type": "ContactPoint",
          telephone: PHONE,
          contactType: "customer service",
          availableLanguage: PROPERTY.activities_services.languages_spoken,
          areaServed: "LK",
        },
      },
      {
        "@type": "VacationRental",
        "@id": `${siteConfig.url}/#vacationRental`,
        additionalType: "Villa",
        name: SITE_CONFIG.name,
        alternateName: ALSO_KNOWN_AS,
        description: siteConfig.description,
        url: siteConfig.url,
        // Google asks for eight or more, with a bedroom, a bathroom and a shared space among them.
        image: [
          "villa_img_02",
          "drone_view_villa",
          "room_01_img_01",
          "room_02_img_01",
          "room_01_img_04_bathroom",
          "kitchen_img_01",
          "garden_img_01",
          "lake_img_01",
          "with_guests_04_dinning",
        ].map(photo),
        // Never change: it is how Google tells this listing from any other.
        identifier: `${siteConfig.url}-vacation-rental-1`,
        address: {
          "@type": "PostalAddress",
          streetAddress: SITE_CONFIG.addressStreet,
          addressLocality: PROPERTY.address.city,
          addressRegion: SITE_CONFIG.addressRegion,
          postalCode: SITE_CONFIG.postalCode,
          addressCountry: "LK",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: SITE_CONFIG.coordinates.lat,
          longitude: SITE_CONFIG.coordinates.lng,
        },
        // Both lines, so the site matches the number on the Google Business Profile.
        telephone: [PHONE, CALL_PHONE],
        hasMap: GOOGLE_LISTING_URL,
        priceRange: "$$",
        // No checkinTime: check-in is 24 hours by arrangement, not a fixed time.
        checkoutTime: "11:00:00+05:30",
        knowsLanguage: ["en"],
        parentOrganization: { "@id": ORGANIZATION_ID },
        sameAs: SAME_AS,
        containsPlace: {
          "@type": "Accommodation",
          additionalType: "EntirePlace",
          name: "The upper floor",
          occupancy: guests,
          numberOfBedrooms: o.bedrooms,
          numberOfBathroomsTotal: o.bathrooms,
          bed: [{ "@type": "BedDetails", typeOfBed: "King", numberOfBeds: o.bedrooms }],
          amenityFeature: [
            amenity("ac"),
            amenity("wifi"),
            amenity("internetType", "Free"),
            amenity("kitchen"),
            amenity("balcony"),
            amenity("patio"),
            amenity("washerDryer"),
            amenity("parkingType", "Free"),
            amenity("airportShuttle"),
            amenity("childFriendly"),
            amenity("crib"),
            amenity("petsAllowed"),
            amenity("smokingAllowed", false),
            amenity("pool", false),
          ],
        },
      },
    ],
  } as const;
}

export function breadcrumbSchema(items: Array<{ name: string; url: string }>): WithContext<BreadcrumbList> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
