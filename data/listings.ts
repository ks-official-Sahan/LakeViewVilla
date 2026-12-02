// Listings: the villa's pages on other platforms. One row per platform.
// `url` is the Listing itself; `share` is the short link the platform gave us, used by /links/<slug>.
export const LISTINGS = {
  booking: {
    platform: "Booking.com",
    url: "https://www.booking.com/hotel/lk/lake-view-tangalle123.html",
    share: "https://www.booking.com/Pulse-81UlHU",
    lede: "View availability, policies and guest reviews on Booking.com.",
  },
  airbnb: {
    platform: "Airbnb",
    url: "https://www.airbnb.com/rooms/1515200538448179024",
    share: "https://www.airbnb.com/l/CfK96vPd",
    lede: "View availability, photographs and guest reviews on Airbnb.",
  },
  facebook: {
    platform: "Facebook",
    url: "https://www.facebook.com/share/17M3VXHKbZ/?mibextid=wwXIfr",
    share: "https://www.facebook.com/share/17M3VXHKbZ/?mibextid=wwXIfr",
    lede: "Posts, reviews and news from the villa on Facebook.",
  },
  instagram: {
    platform: "Instagram",
    url: "https://www.instagram.com/lakeviewvillatangalle/",
    share: "https://www.instagram.com/lakeviewvillatangalle/",
    lede: "Photographs and short videos from the villa on Instagram.",
  },
} as const;

export type ListingSlug = keyof typeof LISTINGS;
