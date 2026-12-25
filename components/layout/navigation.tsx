"use client";

import Link from "next/link";
import { useEffect, useRef, type CSSProperties, type MouseEvent } from "react";
import { usePathname } from "next/navigation";
import { Fab } from "./fab";

// Two lines; in the menu they turn into a cross (.menu-x, globals.css).
const Burger = () => (
  <svg viewBox="0 0 24 24" className="burger size-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M4 8.5h16" />
    <path d="M4 15.5h16" />
  </svg>
);

const NAV = [
  { href: "/stays", label: "Stay" },
  { href: "/gallery", label: "Gallery" },
  { href: "/guides", label: "Guides" },
  { href: "/visit", label: "Find us" },
  { href: "/faq", label: "Questions" },
];

export function Navigation() {
  const path = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();
  // Where a touch on the open menu began: a flick to the right closes it, like pushing it back.
  const touch = useRef<{ x: number; y: number } | null>(null);
  // The page is kept clipped to one screen ([data-pushed], globals.css) until it is back to full size.
  const settle = useRef(0);
  const open = (e: MouseEvent<HTMLButtonElement>) => {
    const page = document.querySelector<HTMLElement>(".page");
    const d = menu.current;
    clearTimeout(settle.current);
    // The menu's button is drawn exactly over this one, so the two lines seem to turn into the cross in place.
    // Measured from layout offsets, which ignore the press spring (it scales the button), else the cross lands a pixel off.
    const el = e.currentTarget;
    const box = (el.offsetParent ?? document.body).getBoundingClientRect();
    d?.style.setProperty("--by", `${box.top + el.offsetTop}px`);
    d?.style.setProperty("--bx", `${document.documentElement.clientWidth - box.left - el.offsetLeft - el.offsetWidth}px`);
    if (page) {
      // The page steps aside about the middle of the screen, wherever it is scrolled to.
      page.style.setProperty("--sy", `${scrollY}px`);
      page.dataset.pushed = "";
    }
    d?.showModal();
  };
  const closed = () => {
    const page = document.querySelector<HTMLElement>(".page");
    const moving = document.documentElement.classList.contains("motion");
    settle.current = window.setTimeout(() => page && delete page.dataset.pushed, moving ? 550 : 0);
  };
  // A new page closes the menu, whichever way it was reached.
  useEffect(() => {
    menu.current?.close();
  }, [path]);
  // Widened to the full nav bar while open: the menu has no place there.
  useEffect(() => {
    const wide = matchMedia("(min-width: 64rem)");
    const f = () => wide.matches && menu.current?.close();
    wide.addEventListener("change", f);
    return () => wide.removeEventListener("change", f);
  }, []);

  const links = (className: string, onClick?: () => void) =>
    NAV.map((n, i) => (
      <Link
        key={n.href}
        href={n.href}
        aria-current={path.startsWith(n.href) ? "page" : undefined}
        className={className}
        onClick={onClick}
        // Its place in the list, so the side menu's rows can follow one another in.
        style={{ "--i": i } as CSSProperties}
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
      <header className="head sticky top-0 z-40 h-(--head) border-b border-(--line) bg-(--glass) backdrop-blur-md">
        <div className="wrap flex h-full items-center justify-between gap-2 sm:gap-4">
          <Link href="/" className="display py-2 text-[clamp(0.8rem,4.4vw,1.05rem)] leading-none whitespace-nowrap sm:text-[1.25rem]" >
            Lake View Villa{" "}
            <em className="mt-1 block text-[0.6em] font-bold tracking-[0.32em]">Tangalle</em>
          </Link>
          <nav
            aria-label="Primary"
            className="hidden items-center rounded-full border border-(--line) p-1 lg:flex"
          >
            {links("rounded-full px-4 py-2.5 text-[0.9375rem] font-medium transition-colors hover:bg-(--card) aria-[current]:text-(--accent)")}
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
            <button
              type="button"
              className="btn menu-open w-12 px-0 lg:hidden"
              aria-label="Open the menu"
              aria-haspopup="dialog"
              aria-controls="menu"
              onClick={open}
            >
              <Burger />
            </button>
          </div>
        </div>
      </header>
      {/*
        The side menu on narrower screens: a modal dialog, so Esc, the focus trap and focus return come
        from the browser. The page shrinks and steps aside to show it (globals.css, .menu).
      */}
      <dialog
        ref={menu}
        id="menu"
        className="menu"
        aria-label="Menu"
        // A tap on the dimmed page beside the panel closes it.
        onClick={(e) => e.target === e.currentTarget && close()}
        onClose={closed}
        onTouchStart={(e) => {
          touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }}
        onTouchEnd={(e) => {
          const t = touch.current;
          touch.current = null;
          if (!t) return;
          const dx = e.changedTouches[0].clientX - t.x;
          const dy = e.changedTouches[0].clientY - t.y;
          if (dx > 48 && dx > Math.abs(dy) * 1.5) close();
        }}
      >
        <div className="menu-in">
          <form method="dialog">
            <button type="submit" className="btn menu-x w-12 px-0" aria-label="Close the menu">
              <Burger />
            </button>
          </form>
          {/* eslint-disable-next-line react-hooks/refs -- close runs on a click, not while rendering */}
          <nav>{links("", close)}</nav>
          <Link href="/#dates" className="btn btn-book w-full" onClick={close} style={{ "--i": NAV.length } as CSSProperties}>
            Check dates
          </Link>
        </div>
      </dialog>
      {/* The booking and contact actions stay under the thumb. */}
      <Fab />
    </>
  );
}
