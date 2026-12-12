"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const clamp = (n: number) => Math.min(1, Math.max(0, n));

// What rises as it enters. Pieces with their own scroll motion are left out.
const RISE = "main :is(h2, .lede, .card, .photo, .rows > *, .panels, .eyebrow):not(.hero *, .day *, .panels *, .card *)";
// Where scroll can drive a CSS animation, these fold in by CSS instead (@keyframes genie in app/globals.css).
const GENIE = ":is(.card, .photo):not(.lift)";

// Scroll motion for every browser. [data-p] gets --p, its progress through the screen (0 to 1);
// RISE elements get .rise, then .in once seen. CSS does the rest (see globals.css, html.motion).
export function Scroll() {
  const path = usePathname();

  useEffect(() => {
    if (!document.documentElement.classList.contains("motion")) return;
    // Smooth wheel scrolling is for mice and trackpads; touch screens already scroll smoothly.
    // Loaded after the page is ready, so it never competes with the first paint.
    if (!matchMedia("(pointer: fine)").matches) return;
    let lenis: import("lenis").default | undefined;
    let gone = false;
    // Lenis runs a frame loop only while the page moves: an always-on loop costs every frame, even at rest.
    let frame = 0;
    let idle = 0;
    const run = (t: number) => {
      lenis!.raf(t);
      idle = lenis!.isScrolling ? 0 : idle + 1;
      frame = idle < 10 ? requestAnimationFrame(run) : 0;
    };
    const kick = () => {
      idle = 0;
      if (lenis) frame ||= requestAnimationFrame(run);
    };
    const ac = new AbortController();
    for (const type of ["wheel", "scroll", "click", "keydown"]) addEventListener(type, kick, { passive: true, signal: ac.signal });
    // Same-page anchors glide with Lenis, stopping where the browser would: below the header
    // (scroll-padding-top) and the target's own scroll-margin-top. Lenis's own anchor option ignores both.
    addEventListener(
      "click",
      (e) => {
        const a = (e.target as Element).closest?.("a[href*='#']") as HTMLAnchorElement | null;
        if (!lenis || !a || a.pathname !== location.pathname || a.target) return;
        const el = a.hash.length > 1 && document.getElementById(decodeURIComponent(a.hash.slice(1)));
        if (!el) return;
        const gap = (v: string) => parseFloat(v) || 0;
        const offset = gap(getComputedStyle(document.documentElement).scrollPaddingTop) + gap(getComputedStyle(el).scrollMarginTop);
        lenis.scrollTo(el, { offset: -offset });
      },
      { signal: ac.signal }
    );
    import("lenis").then(({ default: Lenis }) => {
      if (!gone) lenis = new Lenis();
    });
    return () => {
      gone = true;
      ac.abort();
      cancelAnimationFrame(frame);
      lenis?.destroy();
    };
  }, []);

  useEffect(() => {
    if (!document.documentElement.classList.contains("motion")) return;
    // The page can hydrate after this effect (it lives in the root layout) runs. Marking its elements before then
    // (.rise, --p) is a hydration mismatch, so wait until React owns the page's last element.
    let stop: (() => void) | undefined;
    let wait = 0;
    let tries = 0;
    const poll = () => {
      const el = document.querySelector("main")?.lastElementChild;
      const owned = !el || Object.keys(el).some((k) => k.startsWith("__reactFiber$"));
      if (owned || ++tries > 300) stop = start(); // about 5 s, then run anyway
      else wait = requestAnimationFrame(poll);
    };
    poll();
    return () => {
      cancelAnimationFrame(wait);
      stop?.();
    };
  }, [path]);

  return null;
}

function start() {
  const seen = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        seen.unobserve(e.target);
      }),
    { rootMargin: "0px 0px -8% 0px" }
  );
  // Only what starts below the screen is hidden, so the first screen never flashes.
  // Measure all, then mark all: mixing the two makes the browser lay the page out once per element.
  const genie = CSS.supports("animation-timeline: view()");
  const below = [...document.querySelectorAll(RISE)].filter(
    (el) => !(genie && el.matches(GENIE)) && el.getBoundingClientRect().top >= innerHeight
  );
  for (const el of below) {
    el.classList.add("rise");
    seen.observe(el);
  }

  // Only elements near the screen are measured.
  const near = new Set<HTMLElement>();
  const watch = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) near.add(e.target as HTMLElement);
        else near.delete(e.target as HTMLElement);
      });
      onScroll(); // a jump (anchor link, End key) reports here after its scroll event
    },
    { rootMargin: "25% 0px" }
  );

  const last = new WeakMap<HTMLElement, string>();
  let frame = 0;
  const update = () => {
    frame = 0;
    const vh = innerHeight;
    // Read every box first, then write, so the browser lays out once per frame.
    const next: [HTMLElement, string][] = [];
    for (const el of near) {
      const r = el.getBoundingClientRect();
      // data-p="exit" (the first screen): progress as it leaves.
      // Taller than the screen (a pinned section): progress while it fills the screen.
      const p =
        el.dataset.p === "exit"
          ? -r.top / r.height
          : r.height > vh * 1.5
            ? -r.top / (r.height - vh)
            : (vh - r.top) / (vh + r.height);
      const v = clamp(p).toFixed(3);
      if (last.get(el) !== v) next.push([el, v]);
    }
    for (const [el, v] of next) {
      last.set(el, v);
      el.style.setProperty("--p", v);
    }
  };
  function onScroll() {
    frame ||= requestAnimationFrame(update);
  }
  document.querySelectorAll<HTMLElement>("[data-p]").forEach((el) => watch.observe(el));
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  return () => {
    seen.disconnect();
    watch.disconnect();
    cancelAnimationFrame(frame);
    removeEventListener("scroll", onScroll);
    removeEventListener("resize", onScroll);
  };
}
