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
      className="link aria-[current]:bg-size-[100%_3px] py-1 font-semibold"
    >
      {n.label}
    </Link>
  ));

  return (
    <>
      <a
        href="#content"
        className="btn sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-salt focus:text-pitch"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-(--line) bg-(--ground)">
        <div className="wrap flex min-h-16 items-center justify-between gap-6">
          <Link href="/" className="hull-name text-[1.2rem] leading-none" aria-label="Lake View Villa Tangalle, home">
            Lake View Villa
            <span className="numeral ml-2 text-numeral">Tangalle</span>
          </Link>
          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {links}
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/#dates" className="btn btn-book hidden md:inline-flex">
              Check dates
            </Link>
            <details className="relative lg:hidden">
              <summary className="btn" aria-label="Menu">
                Menu
              </summary>
              <nav
                aria-label="Primary"
                className="absolute right-0 mt-2 flex w-56 flex-col gap-3 rounded-lg bg-salt p-5 text-pitch shadow-[0_12px_28px_-10px_rgb(4_37_45/0.6)]"
              >
                {links}
              </nav>
            </details>
          </div>
        </div>
      </header>
      {/* Phones: the booking action stays under the thumb. */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-(--line) bg-(--ground) p-3 md:hidden">
        <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn btn-book w-full">
          Check dates on WhatsApp
        </a>
      </div>
    </>
  );
}
