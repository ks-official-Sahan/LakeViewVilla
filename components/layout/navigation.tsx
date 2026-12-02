"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { buildWhatsAppUrl } from "@/lib/utils";

const NAV = [
  { href: "/stays", label: "Stay" },
  { href: "/gallery", label: "Gallery" },
  { href: "/guides", label: "Guides" },
  { href: "/visit", label: "Find us" },
  { href: "/faq", label: "Questions" },
];

const WHATSAPP = buildWhatsAppUrl(
  "Hello, I would like to check availability at Lake View Villa Tangalle."
);

export function Navigation() {
  const path = usePathname();
  const links = NAV.map((n) => (
    <Link
      key={n.href}
      href={n.href}
      aria-current={path.startsWith(n.href) ? "page" : undefined}
      className="rounded-full px-4 py-2 text-[0.9375rem] font-medium transition-colors hover:bg-(--card) aria-[current]:text-(--accent)"
    >
      {n.label}
    </Link>
  ));

  return (
    <>
      <a
        href="#content"
        className="btn sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-gold focus:text-night"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-40 h-(--head) border-b border-(--line) bg-(--glass) backdrop-blur-md">
        <div className="wrap flex h-full items-center justify-between gap-2 sm:gap-4">
          <Link href="/" className="display text-[clamp(0.8rem,4.4vw,1.05rem)] leading-none whitespace-nowrap sm:text-[1.25rem]" aria-label="Lake View Villa Tangalle, home">
            Lake View Villa
            <em className="mt-1 block text-[0.6em] font-bold tracking-[0.32em]">Tangalle</em>
          </Link>
          <nav
            aria-label="Primary"
            className="hidden items-center rounded-full border border-(--line) p-1 lg:flex"
          >
            {links}
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              className="btn theme w-12 px-0"
              aria-label="Switch between light and dark theme"
              onClick={() => {
                const d = document.documentElement;
                const next = d.dataset.theme === "dark" ? "light" : "dark";
                d.dataset.theme = next;
                try {
                  localStorage.theme = next;
                } catch {}
              }}
            >
              <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
                <mask id="theme-bite">
                  <rect width="24" height="24" fill="#fff" />
                  <circle className="bite" cx="16" cy="8" r="6" fill="#000" />
                </mask>
                <circle className="orb" cx="12" cy="12" r="4.5" fill="currentColor" mask="url(#theme-bite)" />
                <g className="rays" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                </g>
              </svg>
            </button>
            <Link href="/#dates" className="btn btn-book hidden md:inline-flex">
              Check dates
            </Link>
            <details className="relative lg:hidden">
              <summary className="btn max-sm:px-4" aria-label="Menu">
                Menu
              </summary>
              <nav
                aria-label="Primary"
                className="card absolute right-0 mt-2 flex w-56 flex-col gap-1 bg-(--band) p-3"
              >
                {links}
              </nav>
            </details>
          </div>
        </div>
      </header>
      {/* Phones: the booking action stays under the thumb. */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-(--line) bg-(--glass) p-3 backdrop-blur-xl md:hidden">
        <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn btn-book w-full">
          Check dates on WhatsApp
        </a>
      </div>
    </>
  );
}
