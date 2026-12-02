// Listing ratings: guest review scores published by third-party platforms.
// Booking.com and Airbnb have no public feed, so their figures are read by
// hand; update them and RATINGS_AS_OF together. Google is refreshed live by
// lib/google-reviews.ts when GOOGLE_PLACES_API_KEY is set; the figure here is
// its fallback.
import { PROPERTY } from "./property";

export type ListingRating = {
  platform: string;
  score: number;
  scale: number;
  reviews: number;
  url: string;
};

export const RATINGS_AS_OF = "December 2026";

export const GOOGLE_PLACE_ID = "ChIJtfF2vu5K4ToRyfsgCkqGV5k";
export const GOOGLE_LISTING_URL =
  "https://www.google.com/maps?cid=11049447863332436937";

export const LISTING_RATINGS: ListingRating[] = [
  {
    platform: "Booking.com",
    score: PROPERTY.scores_reviews.overall_score,
    scale: 10,
    reviews: PROPERTY.scores_reviews.reviews_count,
    url: "https://www.booking.com/hotel/lk/lake-view-tangalle123.html",
  },
  {
    platform: "Google",
    score: 5,
    scale: 5,
    reviews: 37,
    url: GOOGLE_LISTING_URL,
  },
  {
    platform: "Airbnb",
    score: 5,
    scale: 5,
    reviews: 4,
    url: "https://www.airbnb.com/rooms/1515200538448179024",
  },
];

export const formatScore = (r: ListingRating) =>
  `${r.scale === 10 && Number.isInteger(r.score) ? r.score : r.score.toFixed(1)}/${r.scale}`;
