import Link from "next/link";
import { CALL_PHONE, CALL_PHONE_TEXT, PHONE, PHONE_TEXT, enquiryLink } from "@/lib/enquiry";
import { PROPERTY } from "@/data/content";
import { LISTING_RATINGS } from "@/data/ratings";
import { LISTINGS } from "@/data/listings";

const PAGES = [
  ["/stays", "Stay"],
  ["/gallery", "Gallery"],
  ["/guides", "Guides"],
  ["/blog", "Blog"],
  ["/visit", "Find us"],
  ["/faq", "Questions"],
] as const;

const ELSEWHERE = [
  ...LISTING_RATINGS.map((r) => [r.url, r.platform] as const),
  [LISTINGS.instagram.url, "Instagram"] as const,
];

// Footer links carry no underline: they sit in labelled lists, so colour and position mark them.
// Phones get 44px rows to tap; wider screens, with a pointer, keep the tighter list.
const LINK =
  "flex min-h-11 items-center transition-colors duration-200 hover:text-(--accent) md:min-h-9";
const HEAD = "soft text-sm font-semibold";

export function Footer() {
  const { occupancy, location } = PROPERTY;
  return (
    <footer className="border-t border-(--line)">
      <div className="wrap planks gap-y-10 pt-14 pb-24 md:pt-16 lg:gap-y-14">
        <div className="col-span-12 lg:col-span-5">
          <p className="display text-3xl">Lake View Villa</p>
          <p className="soft mt-3 max-w-[34ch]">
            {occupancy.bedrooms} bedrooms for up to {occupancy.max_guests} guests, {location.nearest_beach_m} m from
            the beach in Tangalle.
          </p>
          <a
            className="btn btn-book mt-7"
            href={enquiryLink()}
            target="_blank"
            rel="noopener noreferrer"
          >
            Message us on WhatsApp
          </a>
        </div>

        <div className="col-span-12 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-[1fr_1fr_auto] lg:col-span-7 lg:pt-1">
          <nav aria-labelledby="footer-pages">
            <h2 id="footer-pages" className={HEAD}>
              The villa
            </h2>
            <ul className="mt-2">
              {PAGES.map(([href, label]) => (
                <li key={href}>
                  <Link className={LINK} href={href}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={HEAD}>Book or follow</h2>
            <ul className="mt-2">
              {ELSEWHERE.map(([href, label]) => (
                <li key={label}>
                  <a className={LINK} href={href} target="_blank" rel="noopener noreferrer">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <h2 className={HEAD}>Reach us</h2>
            <ul className="mt-2">
              <li>
                <a className={`${LINK} numeral`} href={`tel:${PHONE}`}>
                  {PHONE_TEXT}
                </a>
              </li>
              <li>
                <a className={`${LINK} numeral`} href={`tel:${CALL_PHONE}`}>
                  {CALL_PHONE_TEXT}
                </a>
              </li>
              <li>
                <a className={`${LINK} [overflow-wrap:anywhere]`} href={`mailto:${PROPERTY.email}`}>
                  {PROPERTY.email}
                </a>
              </li>
            </ul>
            <address className="soft mt-3 text-sm not-italic">
              Julgahawalagoda, Kadurupokuna South
              <br />
              Tangalle, Southern Province
            </address>
          </div>
        </div>

        <div className="soft col-span-12 flex flex-col gap-1 border-t border-(--line) pt-6 text-sm md:flex-row md:items-center md:justify-between">
          <p>Photographs of the villa are our own. Other photographs are credited on their pages.</p>
          <Link className={LINK} href="/developer">
            Site by Sahan
          </Link>
        </div>
      </div>
      {/* Credit for screen readers and crawlers; out of the tab order so no invisible focus stop. */}
      <Link href="/developer" className="sr-only" tabIndex={-1}>
        Website by Sahan Sachintha
      </Link>
    </footer>
  );
}
