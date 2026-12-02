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
      className="rounded-full px-4 py-2 text-[0.9375rem] font-medium transition-colors hover:bg-ivory/10 aria-[current]:text-gold"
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
      <header className="sticky top-0 z-40 h-(--head) bg-linear-to-b from-night/95 via-night/70 to-transparent">
        <div className="wrap flex h-full items-center justify-between gap-4">
          <Link href="/" className="display text-[1.05rem] leading-none whitespace-nowrap sm:text-[1.25rem]" aria-label="Lake View Villa Tangalle, home">
            Lake View Villa
            <em className="mt-1 block text-[0.6em] font-bold tracking-[0.32em]">Tangalle</em>
          </Link>
          <nav
            aria-label="Primary"
            className="hidden items-center rounded-full border border-(--line) bg-night/60 p-1 backdrop-blur-xl lg:flex"
          >
            {links}
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/#dates" className="btn btn-book hidden md:inline-flex">
              Check dates
            </Link>
            <details className="relative lg:hidden">
              <summary className="btn bg-night/60 backdrop-blur-xl" aria-label="Menu">
                Menu
              </summary>
              <nav
                aria-label="Primary"
                className="card absolute right-0 mt-2 flex w-56 flex-col gap-1 bg-raise p-3"
              >
                {links}
              </nav>
            </details>
          </div>
        </div>
      </header>
      {/* Phones: the booking action stays under the thumb. */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-(--line) bg-night/85 p-3 backdrop-blur-xl md:hidden">
        <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn btn-book w-full">
          Check dates on WhatsApp
        </a>
      </div>
    </>
  );
}
