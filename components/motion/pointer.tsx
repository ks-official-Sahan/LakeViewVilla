"use client";

import { useEffect, useRef } from "react";

const LENS = ".drum > div";
// Photographs take a liquid reveal instead (styles: .photo[data-lens] in globals.css). A map is no photograph.
const REVEAL = ".photo:not(:has(iframe))";
const TRAIL = 5;
const TEXT = "h1, h2";
const LINK = "a, button, summary, select, [role=button]";
const PRESS = "a, button, summary, .card, .photo";

// Two touches for the whole site, only when the visitor allows motion.
// Whatever is pressed gives under the finger and springs back past rest.
// A drop of liquid trails a mouse pointer (styles: .cursor in globals.css): over a photograph it leaves
// a trail of full colour that melts away behind it, a negative over headings.
export function Pointer() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!document.documentElement.classList.contains("motion")) return;
    const ac = new AbortController();
    const on = { signal: ac.signal, passive: true };

    addEventListener(
      "pointerdown",
      (e) => {
        const t = e.target as Element;
        const el = t.closest<HTMLElement>(PRESS);
        if (!el || t.closest("input, select, textarea, label, .drum")) return;
        const r = el.getBoundingClientRect();
        const s = 1 - Math.min(0.05, 12 / Math.max(r.width, r.height)); // big things give less
        const press = el.animate([{ scale: 1 }, { scale: s }], { duration: 120, easing: "ease-out", fill: "forwards" });
        const lift = new AbortController();
        const release = () => {
          lift.abort();
          press.cancel();
          el.animate(
            [{ scale: s }, { scale: 2 - s, offset: 0.35 }, { scale: 1 - (1 - s) / 4, offset: 0.7 }, { scale: 1 }],
            { duration: 340, easing: "ease-out" }
          );
        };
        addEventListener("pointerup", release, { signal: lift.signal });
        addEventListener("pointercancel", release, { signal: lift.signal });
      },
      on
    );

    const el = ref.current!;
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return () => ac.abort();
    let x = 0;
    let y = 0;
    let cx = 0;
    let cy = 0;
    let frame = 0;
    let last = 0;
    let moved = 0;
    let turn = 0;
    // The reveal: a chain of points, each chasing the one before it, inside the photograph under the pointer.
    const trail = Array.from({ length: TRAIL }, () => ({ x: 0, y: 0 }));
    let pic: HTMLElement | null = null; // the photograph being revealed
    let want: HTMLElement | null = null; // the one under the pointer
    let k = 0; // how open the reveal is, 0 to 1
    const snap = () => trail.forEach((p) => ((p.x = cx), (p.y = cy)));
    const draw = (dx: number, dy: number) => {
      // Stretched along its path as far as it lags behind: the liquid part. The angle holds once
      // the lag is under a pixel, so a settling drop never spins.
      const s = Math.min(Math.hypot(dx, dy) / 150, 0.45);
      if (Math.abs(dx) + Math.abs(dy) > 1) turn = Math.atan2(dy, dx);
      el.style.transform = `translate(${cx}px,${cy}px) rotate(${turn}rad) scale(${1 + s},${1 - s / 2})`;
    };
    const hide = () => {
      el.removeAttribute("data-on");
      want = null; // the reveal melts away
      frame ||= requestAnimationFrame(tick);
    };
    const tick = (now: number) => {
      // Same feel at 60 and 120 Hz: closes 1 - 1/e of the gap every 40 ms; a long gap (a hidden tab) jumps.
      const dt = last ? Math.min(now - last, 100) : 16;
      const f = last ? 1 - Math.exp(-dt / 40) : 0.35;
      const g = 1 - Math.exp(-dt / 110); // the reveal opens and melts a little slower than the drop moves
      last = now;
      const dx = x - cx;
      const dy = y - cy;
      cx += dx * f;
      cy += dy * f;
      draw(x - cx, y - cy);
      let busy = Math.abs(dx) + Math.abs(dy) > 0.2;
      if (pic || want) {
        // Moving to another photograph: the old reveal closes first, then the new one opens from the pointer.
        if (pic !== want && k < 0.02) {
          pic?.removeAttribute("data-lens");
          pic = want;
          k = 0;
          snap();
        }
        const goal = pic && pic === want ? 1 : 0;
        k += (goal - k) * g;
        let prev = { x: cx, y: cy };
        for (const p of trail) {
          busy ||= Math.abs(prev.x - p.x) + Math.abs(prev.y - p.y) > 0.2;
          p.x += (prev.x - p.x) * f;
          p.y += (prev.y - p.y) * f;
          prev = p;
        }
        busy ||= Math.abs(goal - k) > 0.005;
        if (pic && !goal && !busy) {
          pic.removeAttribute("data-lens");
          pic = null;
          k = 0;
        } else if (pic) {
          // Read the box first, then write: one layout a frame.
          const r = pic.getBoundingClientRect();
          const s = pic.style;
          s.setProperty("--k", k.toFixed(3));
          trail.forEach((p, i) => {
            s.setProperty(`--x${i}`, `${(p.x - r.left).toFixed(1)}px`);
            s.setProperty(`--y${i}`, `${(p.y - r.top).toFixed(1)}px`);
          });
          if (!pic.hasAttribute("data-lens")) pic.setAttribute("data-lens", "");
        }
      }
      frame = busy ? requestAnimationFrame(tick) : 0;
      if (!frame) last = 0;
    };
    const over = (t: Element | null) => {
      // A heading is one state end to end: its gold words would turn blue in the negative, so a
      // heading that has them takes the lens throughout instead of flipping word by word.
      const h = t?.closest(TEXT);
      want = t?.closest<HTMLElement>(REVEAL) ?? null;
      const v = !t ? "" : want ? "reveal" : t.closest(LENS) ? "photo" : h ? (h.querySelector("em") ? "photo" : "text") : t.closest(LINK) ? "link" : "";
      if (el.dataset.over !== v) el.dataset.over = v;
    };
    addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType !== "mouse") return;
        // Appears under the pointer instead of flying in from where it was last seen: on entry, and
        // after a jump no leave event reported (back from another window, an embed, a native picker).
        const jump = e.timeStamp - moved > 120 && Math.hypot(e.clientX - x, e.clientY - y) > 64;
        moved = e.timeStamp;
        x = e.clientX;
        y = e.clientY;
        if (!el.hasAttribute("data-on") || jump) {
          cx = x;
          cy = y;
          snap();
          draw(0, 0);
        }
        el.setAttribute("data-on", "");
        over(e.target as Element);
        frame ||= requestAnimationFrame(tick);
      },
      on
    );
    // What sits under a still pointer changes as the page scrolls.
    // The reveal is drawn in the photograph's own box, so a scroll redraws it too.
    addEventListener(
      "scroll",
      () => {
        if (!el.hasAttribute("data-on")) return;
        over(document.elementFromPoint(x, y));
        frame ||= requestAnimationFrame(tick);
      },
      on
    );
    document.documentElement.addEventListener("pointerleave", hide, on);
    document.addEventListener("mouseout", (e) => !e.relatedTarget && hide(), on);
    addEventListener("blur", hide, on);
    return () => {
      ac.abort();
      cancelAnimationFrame(frame);
      pic?.removeAttribute("data-lens");
    };
  }, []);

  return (
    <div ref={ref} className="cursor" aria-hidden>
      <span />
    </div>
  );
}
