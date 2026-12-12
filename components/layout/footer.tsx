import Link from "next/link";
import { PHONE, PHONE_TEXT, enquiryLink } from "@/lib/enquiry";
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

// Phones get 44px rows to tap; wider screens, with a pointer, keep the tighter list.
const ROW = "flex min-h-11 items-center md:min-h-0 md:py-1";
// The underline sits on the link's own box, so the 44px phone tap area is a pseudo-element, not padding.
const HIT = "relative max-md:before:absolute max-md:before:inset-x-0 max-md:before:top-1/2 max-md:before:h-11 max-md:before:-translate-y-1/2";

export function Footer() {
  return (
    <footer className="border-t border-(--line)">
      <div className="wrap planks gap-y-10 pt-14 pb-24 md:gap-y-12 md:pt-16">
        <div className="col-span-12 lg:col-span-4">
          <p className="display text-3xl">Lake View Villa</p>
          <p className="eyebrow mt-3">Tangalle · Sri Lanka</p>
          <address className="soft mt-6 not-italic">
            Julgahawalagoda, Kadurupokuna South
            <br />
            Tangalle, Southern Province
          </address>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              className="btn btn-book"
              href={enquiryLink()}
              target="_blank"
              rel="noopener noreferrer"
            >
              Message us on WhatsApp
            </a>
            <a className="btn" href={`tel:${PHONE}`}>
              <span className="numeral">{PHONE_TEXT}</span>
            </a>
          </div>
        </div>

        <nav aria-labelledby="footer-pages" className="col-span-6 md:col-span-4 lg:col-span-2 lg:col-start-6">
          <h2 id="footer-pages" className="soft text-sm font-semibold">
            The villa
          </h2>
          <ul className="mt-2 md:mt-3">
            {PAGES.map(([href, label]) => (
              <li key={href} className={ROW}>
                <Link className={`link ${HIT}`} href={href}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-span-6 md:col-span-4 lg:col-span-2">
          <h2 className="soft text-sm font-semibold">Book or follow</h2>
          <ul className="mt-2 md:mt-3">
            {ELSEWHERE.map(([href, label]) => (
              <li key={label} className={ROW}>
                <a className={`link ${HIT}`} href={href} target="_blank" rel="noopener noreferrer">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-12 md:col-span-4 lg:col-span-3">
          <h2 className="soft text-sm font-semibold">Write to us</h2>
          <p className={`${ROW} mt-2 md:mt-3`}>
            <a className={`link break-all ${HIT}`} href={`mailto:${PROPERTY.email}`}>
              {PROPERTY.email}
            </a>
          </p>
        </div>

        <div className="soft col-span-12 flex flex-col gap-2 border-t border-(--line) pt-6 text-sm md:flex-row md:items-center md:justify-between">
          <p>Photographs of the villa are our own. Other photographs are credited on their pages.</p>
          <p className={ROW}>
            <Link className={`link ${HIT}`} href="/developer">
              Site by Sahan
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
