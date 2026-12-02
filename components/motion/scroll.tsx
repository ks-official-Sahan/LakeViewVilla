"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

const clamp = (n: number) => Math.min(1, Math.max(0, n));

// Scroll motion for every browser: [data-in] gets .in once seen; [data-p] gets --p,
// its progress through the screen (0 to 1). CSS does the rest (see globals.css, html.motion).
export function Scroll() {
  const path = usePathname();

  useEffect(() => {
    if (!document.documentElement.classList.contains("motion")) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true });
    return () => lenis.destroy();
  }, []);

  useEffect(() => {
    if (!document.documentElement.classList.contains("motion")) return;

    const seen = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          seen.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -8% 0px" }
    );
    document.querySelectorAll("[data-in]").forEach((el) => seen.observe(el));

    const tracked = [...document.querySelectorAll<HTMLElement>("[data-p]")];
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = innerHeight;
      for (const el of tracked) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -vh || r.top > 2 * vh) continue;
        // Taller than the screen (a pinned section): progress while it fills the screen.
        // data-p="exit" (the first screen): progress as it leaves.
        const p =
          el.dataset.p === "exit"
            ? -r.top / r.height
            : r.height > vh * 1.5
              ? -r.top / (r.height - vh)
              : (vh - r.top) / (vh + r.height);
        el.style.setProperty("--p", clamp(p).toFixed(4));
      }
    };
    const onScroll = () => (frame ||= requestAnimationFrame(update));
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, [path]);

  return null;
}
