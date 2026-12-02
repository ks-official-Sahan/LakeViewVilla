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
      className="link bg-size-[0%_1.5px] py-1 font-semibold hover:bg-size-[100%_1.5px] aria-[current]:bg-size-[100%_1.5px]"
    >
      {n.label}
    </Link>
  ));

  return (
    <>
      <a
        href="#content"
        className="btn sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-paper focus:text-inkwell"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-40 bg-(--ground)">
        <div className="wrap flex min-h-16 items-center justify-between gap-6">
          <Link href="/" className="display text-[1.25rem] leading-none whitespace-nowrap sm:text-[1.6rem]" aria-label="Lake View Villa Tangalle, home">
            Lake View Villa
            <em className="ml-2">Tangalle</em>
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
                className="absolute right-0 mt-2 flex w-56 flex-col gap-3 card p-5 shadow-[0_18px_40px_-16px_rgb(31_42_36/0.5)]"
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
