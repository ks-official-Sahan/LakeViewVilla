// Live Google rating and reviews from the Places API (New), refreshed daily.
// Without GOOGLE_PLACES_API_KEY, or when the request fails, callers get the
// hand-read figures from data/ratings.ts and no review texts.
import { cacheLife } from "next/cache";
import {
  GOOGLE_PLACE_ID,
  LISTING_RATINGS,
  type ListingRating,
} from "@/data/ratings";

export type GoogleReview = {
  author: string;
  authorUrl?: string;
  rating: number;
  text: string;
  when: string;
};

export type ListingData = {
  ratings: ListingRating[];
  reviews: GoogleReview[];
  googleIsLive: boolean;
};

const MIN_STARS = 4;

export async function getListingData(): Promise<ListingData> {
  "use cache";
  cacheLife("days");

  const fallback: ListingData = {
    ratings: LISTING_RATINGS,
    reviews: [],
    googleIsLive: false,
  };
  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!key) return fallback;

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
    if (!res.ok) return fallback;
    const place = await res.json();
    if (typeof place.rating !== "number" || typeof place.userRatingCount !== "number")
      return fallback;

    return {
      googleIsLive: true,
      ratings: LISTING_RATINGS.map((r) =>
        r.platform === "Google"
          ? { ...r, score: place.rating, reviews: place.userRatingCount }
          : r
      ),
      reviews: (Array.isArray(place.reviews) ? place.reviews : [])
        .filter((v: any) => v?.rating >= MIN_STARS && v?.text?.text)
        .map((v: any) => ({
          author: v.authorAttribution?.displayName ?? "Google user",
          authorUrl: v.authorAttribution?.uri,
          rating: v.rating,
          text: v.text.text,
          when: v.relativePublishTimeDescription ?? "",
        })),
    };
  } catch {
    // shortcut: a failed request is cached for a day like a good one; add a shorter cacheLife on failure if that proves too long.
    return fallback;
  }
}
