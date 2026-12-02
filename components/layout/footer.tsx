import Link from "next/link";
import { PROPERTY, SITE_CONFIG } from "@/data/content";
import { LISTING_RATINGS } from "@/data/ratings";

const PAGES = [
  ["/stays", "Stay"],
  ["/gallery", "Gallery"],
  ["/guides", "Guides"],
  ["/visit", "Find us"],
  ["/faq", "Questions"],
] as const;

export function Footer() {
  return (
    <footer className="border-t border-(--line)">
      <div className="wrap planks py-16">
        <div className="col-span-12 md:col-span-5">
          <p className="hull-name text-3xl">Lake View Villa</p>
          <p className="numeral mt-1 text-xl text-numeral">Tangalle · Sri Lanka</p>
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
              href="https://www.instagram.com/lakeviewvillatangalle/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
          </li>
        </ul>
        <ul className="col-span-12 space-y-2 md:col-span-3">
          <li>
            <a className="link numeral text-xl" href={`tel:${SITE_CONFIG.whatsappNumber}`}>
              {SITE_CONFIG.whatsappNumberText}
            </a>
          </li>
          <li>
            <a className="link break-all" href={`mailto:${PROPERTY.email}`}>
              {PROPERTY.email}
            </a>
          </li>
        </ul>
        <p className="soft col-span-12 mt-8 text-sm">
          Photographs are our own, taken at the villa and nearby.{" "}
          <Link className="link" href="/developer">
            Site by Sahan
          </Link>
        </p>
      </div>
    </footer>
  );
}
