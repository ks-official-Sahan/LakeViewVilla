// Listing ratings and guest review quotes. No hooks, so both render on the
// server. Colours come from the surrounding ground (hull or band).
import { RATINGS_AS_OF, formatScore } from "@/data/ratings";
import type { ListingData } from "@/lib/google-reviews";

export function ListingRatings({
  listing,
  className = "",
}: {
  listing: ListingData;
  className?: string;
}) {
  return (
    <div className={className}>
      <ul className="flex flex-wrap gap-x-10 gap-y-4">
        {listing.ratings.map((r) => (
          <li key={r.platform}>
            <a href={r.url} target="_blank" rel="noopener noreferrer" className="group block">
              <span className="numeral block text-4xl leading-none">{formatScore(r)}</span>
              <span className="link">
                {r.platform}, {r.reviews} reviews
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className="soft mt-4 text-sm">
        {listing.googleIsLive
          ? `Google rating updated daily. Booking.com and Airbnb as of ${RATINGS_AS_OF}.`
          : `Ratings as of ${RATINGS_AS_OF}.`}
      </p>
    </div>
  );
}

export function GuestReviews({
  listing,
  className = "",
}: {
  listing: ListingData;
  className?: string;
}) {
  if (!listing.reviews.length) return null;
  return (
    <section aria-labelledby="guest-reviews-heading" className={className}>
      <h2 id="guest-reviews-heading">What guests wrote</h2>
      {/* A scroll-snap row: swipe, drag the scrollbar or use the arrow keys. No script. */}
      <ul
        tabIndex={0}
        aria-label="Guest reviews"
        className="mt-10 flex snap-x snap-mandatory gap-(--plank) overflow-x-auto pb-6"
      >
        {listing.reviews.map((v) => (
          <li
            key={`${v.platform}-${v.author}`}
            className="w-[86%] shrink-0 snap-start border-t-2 border-(--ink) pt-5 sm:w-[46%] lg:w-[31%]"
          >
            <figure className="flex h-full flex-col">
              <blockquote className="grow">“{v.text}”</blockquote>
              <figcaption className="mt-5 text-sm">
                <span className="font-bold">{v.author}</span>
                {v.from && <span>, {v.from}</span>}
                {" · "}
                <a href={v.url} target="_blank" rel="noopener noreferrer" className="link">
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
