// Real guest reviews, read by hand from the villa's public listings in
// December 2026 and quoted as written (whole sentences, nothing reworded).
// Names are shortened to a first name. Never add a review that a guest did
// not write.
import { GOOGLE_LISTING_URL } from "./ratings";

export type GuestReview = {
  author: string;
  from?: string;
  platform: "Booking.com" | "Google" | "Airbnb";
  text: string;
  url: string;
};

const BOOKING = "https://www.booking.com/hotel/lk/lake-view-tangalle123.html#tab-reviews";
const AIRBNB = "https://www.airbnb.com/rooms/1515200538448179024/reviews";

export const GUEST_REVIEWS: GuestReview[] = [
  {
    author: "Andreas",
    from: "Austria",
    platform: "Booking.com",
    text: "Lovely family who runs the place! They helped us in more ways we even thought of. Absolutely recommend! And you get two big rooms and a huge terrace. Beds are comfy and breakfast is a great local one with lots of love!",
    url: BOOKING,
  },
  {
    author: "Xan C.",
    platform: "Google",
    text: "Great serene location in Tangalle. Over looking a beautiful lake. They were so flexible with our booking to help us have the perfect trip. Gave us wonderful breakfast every morning at a great price.",
    url: GOOGLE_LISTING_URL,
  },
  {
    author: "Chamal",
    platform: "Airbnb",
    text: "The host family was so generous they gave us milk rice for Breakfast and a welcome drink too. If you’re looking for a clean place with very comfortable beds look no Further.",
    url: AIRBNB,
  },
  {
    author: "Maria",
    from: "Australia",
    platform: "Booking.com",
    text: "Beautiful property, amazingly friendly and helpful family who will do whatever is needed to make your stay perfect. Gorgeous gardens filled with wildlife to just sit back and enjoy.",
    url: BOOKING,
  },
  {
    author: "Jan W.",
    platform: "Google",
    text: "It’s a wonderful and beautiful place in Goyambokka! Quiet neigbourhood, across a pond (but no mosquitos), located in a beautiful garden, 5-10 min to several beautiful beaches. You rent the complete second floor of the building and can have your privacy.",
    url: GOOGLE_LISTING_URL,
  },
  {
    author: "Ignas",
    from: "Lithuania",
    platform: "Booking.com",
    text: "I really enjoyed the stay. Very hospitable family which helps you. Amazing breakfast. And all is needed in your room.",
    url: BOOKING,
  },
  {
    author: "Izdihar A.",
    platform: "Google",
    text: "Lake View Villa was the perfect end to my amazing trip. I had the whole second floor to myself, with a gorgeous view, lovely traditional furnishings, and the most relaxing atmosphere.",
    url: GOOGLE_LISTING_URL,
  },
  {
    author: "Małgorzata",
    from: "Poland",
    platform: "Booking.com",
    text: "Pretty house, clean and comfortable rooms with everything you need. Huge terrace with impressive garden view.",
    url: BOOKING,
  },
  {
    author: "Rai R.",
    platform: "Google",
    text: "A place so good that if I return to Sri Lanka long-term, this is where I’d want to stay again.",
    url: GOOGLE_LISTING_URL,
  },
];
