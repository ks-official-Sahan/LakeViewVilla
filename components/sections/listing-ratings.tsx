// Listing ratings row and Google review quotes. No hooks, so it renders in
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

export function GoogleReviews({ listing }: { listing: ListingData }) {
  if (!listing.reviews.length) return null;
  const google = listing.ratings.find((r) => r.platform === "Google");
  return (
    <section aria-labelledby="google-reviews-heading">
      <h2
        id="google-reviews-heading"
        className="mb-8 text-center text-3xl font-bold md:text-4xl"
      >
        What guests say on Google
      </h2>
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {listing.reviews.map((v) => (
          <li
            key={`${v.author}-${v.when}`}
            className="rounded-2xl bg-current/5 p-6 ring-1 ring-current/10"
          >
            <figure>
              <div
                className="mb-3 flex gap-0.5 text-yellow-400"
                role="img"
                aria-label={`${v.rating} out of 5 stars`}
              >
                {Array.from({ length: v.rating }, (_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                ))}
              </div>
              <blockquote className="text-sm leading-relaxed opacity-90">
                {v.text}
              </blockquote>
              <figcaption className="mt-4 text-sm">
                {v.authorUrl ? (
                  <a
                    href={v.authorUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold underline-offset-4 hover:underline"
                  >
                    {v.author}
                  </a>
                ) : (
                  <span className="font-semibold">{v.author}</span>
                )}
                <span className="opacity-70">
                  {" "}
                  · {v.when ? `${v.when} · ` : ""}Google review
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      {google && (
        <p className="mt-8 text-center text-sm">
          <a
            href={google.url}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4"
          >
            Read all {google.reviews} reviews on Google
          </a>
        </p>
      )}
    </section>
  );
}
