// Listing ratings and guest review quotes. Both render on the server; only the
// two arrow buttons of the review row carry script. Colours come from the surrounding surface.
import { RATINGS_AS_OF, formatScore } from "@/data/ratings";
import type { ListingData } from "@/lib/google-reviews";
import { ScrollButtons } from "@/components/site/scroll-buttons";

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
              <span className="numeral block text-4xl leading-none text-numeral">{formatScore(r)}</span>
              <span className="link link-hover">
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
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 id="guest-reviews-heading">
          What guests <em>wrote</em>
        </h2>
        <ScrollButtons target="guest-reviews" label="reviews" />
      </div>
      {/* A scroll-snap row: swipe, use the arrow keys or the two buttons. No scrollbars: the cut-off card shows there is more. */}
      <ul
        id="guest-reviews"
        tabIndex={0}
        aria-label="Guest reviews"
        className="mt-10 flex snap-x snap-mandatory gap-(--plank) overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {listing.reviews.map((v) => (
          <li
            key={`${v.platform}-${v.author}`}
            className="card w-[86%] shrink-0 snap-start sm:w-[46%] lg:w-[31%]"
          >
            <figure className="flex h-full flex-col">
              <blockquote className="grow">“{v.text}”</blockquote>
              <figcaption className="mt-5 text-sm">
                <span className="font-bold">{v.author}</span>
                {v.from && <span>, {v.from}</span>}
                {" · "}
                {/* The ::after widens the tap area without moving the drawn underline. */}
                <a href={v.url} target="_blank" rel="noopener noreferrer" className="link relative after:absolute after:-inset-x-2 after:-inset-y-3 after:content-['']">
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
