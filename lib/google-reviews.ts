// Live Google rating and reviews from the Places API (New), refreshed daily.
// Without GOOGLE_PLACES_API_KEY, or when the request fails, callers get the
// hand-read figures from data/ratings.ts and the hand-read reviews in
// data/reviews.ts.
import { cacheLife } from "next/cache";
import { GUEST_REVIEWS, type GuestReview } from "@/data/reviews";
import {
  GOOGLE_LISTING_URL,
  GOOGLE_PLACE_ID,
  LISTING_RATINGS,
  type ListingRating,
} from "@/data/ratings";

export type ListingData = {
  ratings: ListingRating[];
  reviews: GuestReview[];
  googleIsLive: boolean;
};

const MIN_STARS = 4;

export async function getListingData(): Promise<ListingData> {
  "use cache";

  const fallback: ListingData = {
    ratings: LISTING_RATINGS,
    reviews: GUEST_REVIEWS,
    googleIsLive: false,
  };
  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!key) {
    cacheLife("days");
    return fallback;
  }

  try {
    const res = await fetch(
      `https://places.googleapis.com/v1/places/${GOOGLE_PLACE_ID}`,
      {
        headers: {
          "X-Goog-Api-Key": key,
          "X-Goog-FieldMask": "rating,userRatingCount,reviews",
        },
      }
    );
    if (!res.ok) throw new Error(`Places ${res.status}`);
    const place = await res.json();
    if (typeof place.rating !== "number" || typeof place.userRatingCount !== "number")
      throw new Error("Places answered without a rating");

    cacheLife("days");
    return {
      googleIsLive: true,
      ratings: LISTING_RATINGS.map((r) =>
        r.platform === "Google"
          ? { ...r, score: place.rating, reviews: place.userRatingCount }
          : r
      ),
      // Live Google reviews replace the hand-read Google ones; Booking.com
      // and Airbnb have no feed, so theirs always come from data/reviews.ts.
      reviews: [
        ...(Array.isArray(place.reviews) ? place.reviews : [])
          .filter((v: any) => v?.rating >= MIN_STARS && v?.text?.text)
          .map(
            (v: any): GuestReview => ({
              author: v.authorAttribution?.displayName ?? "Google user",
              platform: "Google",
              text: v.text.text,
              url: v.authorAttribution?.uri ?? GOOGLE_LISTING_URL,
            })
          ),
        ...GUEST_REVIEWS.filter((r) => r.platform !== "Google"),
      ],
    };
  } catch (error) {
    console.error("[reviews]", error instanceof Error ? error.message : error);
    // A failure is kept for minutes, not a day, so Google is asked again soon.
    cacheLife({ stale: 300, revalidate: 900, expire: 86400 });
    return fallback;
  }
}
