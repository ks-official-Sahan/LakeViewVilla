// Listing ratings row and guest review quotes. No hooks, so it renders in
// both server and client components. Colours derive from the parent's text
// colour, so it works on light and dark sections.
import { Star } from "lucide-react";
import { RATINGS_AS_OF, formatScore } from "@/data/ratings";
import type { ListingData } from "@/lib/google-reviews";

export function ListingRatings({
  listing,
  className,
}: {
  listing: ListingData;
  className?: string;
}) {
  return (
    <div className={className}>
      <ul className="flex flex-wrap items-center justify-center gap-2">
        {listing.ratings.map((r) => (
          <li key={r.platform}>
            <a
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-current/5 px-3 py-1.5 text-sm font-medium ring-1 ring-current/15 transition-colors hover:bg-current/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
            >
              <Star
                className="h-4 w-4 fill-current text-yellow-400"
                aria-hidden="true"
              />
              <span>
                {r.platform} {formatScore(r)}
              </span>
              <span className="opacity-70">· {r.reviews} reviews</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-center text-xs opacity-70">
        {listing.googleIsLive
          ? `Google rating updated daily. Booking.com and Airbnb as of ${RATINGS_AS_OF}.`
          : `Ratings as of ${RATINGS_AS_OF}.`}
      </p>
    </div>
  );
}

export function GuestReviews({
  listing,
  className,
}: {
  listing: ListingData;
  className?: string;
}) {
  if (!listing.reviews.length) return null;
  return (
    <section aria-labelledby="guest-reviews-heading" className={className}>
      <h2
        id="guest-reviews-heading"
        className="text-center text-3xl font-bold md:text-4xl"
      >
        What guests say
      </h2>
      {/* A scroll-snap row: swipe, drag the scrollbar or use the arrow keys. No script. */}
      <ul
        tabIndex={0}
        aria-label="Guest reviews"
        className="mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
      >
        {listing.reviews.map((v) => (
          <li
            key={`${v.platform}-${v.author}`}
            className="flex w-[85%] shrink-0 snap-start flex-col rounded-2xl bg-current/5 p-6 ring-1 ring-current/10 sm:w-[46%] lg:w-[31%]"
          >
            <figure className="flex h-full flex-col">
              <blockquote className="grow text-sm leading-relaxed opacity-90">
                “{v.text}”
              </blockquote>
              <figcaption className="mt-4 text-sm">
                <span className="font-semibold">{v.author}</span>
                {v.from && <span className="opacity-70">, {v.from}</span>}
                <span className="opacity-70"> · </span>
                <a
                  href={v.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 opacity-80 hover:opacity-100"
                >
                  {v.platform} review
                </a>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
