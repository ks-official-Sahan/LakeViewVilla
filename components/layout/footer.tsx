import Link from "next/link";
import { PHONE, PHONE_TEXT } from "@/lib/enquiry";
import { PROPERTY, SITE_CONFIG } from "@/data/content";
import { LISTING_RATINGS } from "@/data/ratings";
import { LISTINGS } from "@/data/listings";
import { ARTICLES } from "@/data/articles";

const PAGES = [
  ["/stays", "Stay"],
  ["/gallery", "Gallery"],
  ["/guides", "Guides"],
  ...ARTICLES.map((a) => [`/${a.slug}`, a.label] as const),
  ["/visit", "Find us"],
  ["/faq", "Questions"],
] as const;

export function Footer() {
  return (
    <footer className="border-t border-(--line)">
      <div className="wrap planks py-16">
        <div className="col-span-12 md:col-span-5">
          <p className="display text-3xl">Lake View Villa</p>
          <p className="eyebrow mt-3">Tangalle · Sri Lanka</p>
          <address className="soft mt-6 not-italic">
            Julgahawalagoda, Kadurupokuna South
            <br />
            Tangalle, Southern Province
          </address>
        </div>
        <nav aria-label="Pages" className="col-span-6 md:col-span-2">
          <ul className="space-y-2">
            {PAGES.map(([href, label]) => (
              <li key={href}>
                <Link className="link" href={href}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="col-span-6 space-y-2 md:col-span-2">
          {LISTING_RATINGS.map((r) => (
            <li key={r.platform}>
              <a className="link" href={r.url} target="_blank" rel="noopener noreferrer">
                {r.platform}
              </a>
            </li>
          ))}
          <li>
            <a
              className="link"
              href={LISTINGS.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
          </li>
        </ul>
        <ul className="col-span-12 space-y-2 md:col-span-3">
          <li>
            <a className="link numeral text-xl" href={`tel:${PHONE}`}>
              {PHONE_TEXT}
            </a>
          </li>
          <li>
            <a className="link break-all" href={`mailto:${PROPERTY.email}`}>
              {PROPERTY.email}
            </a>
          </li>
        </ul>
        <p className="soft col-span-12 mt-8 text-sm">
          Photographs of the villa are our own. Other photographs are credited on their pages.{" "}
          <Link className="link" href="/developer">
            Site by Sahan
          </Link>
        </p>
      </div>
    </footer>
  );
}
