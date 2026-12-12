"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

type Photo = readonly [name: string, alt: string];

const wrap = (d: number, n: number) => (((d % n) + n * 1.5) % n) - n / 2;
// Night photographs: the site-wide photo grade would muddy them.
const KEEP = new Set(["villa_img_02", "new_img_6360"]);

// Photographs on the inside of a turning drum (styles: .drum in globals.css). It steps one photograph
// every few seconds and lands on a spring; a drag throws it, a tap brings a photograph to the front.
export function Drum({ photos }: { photos: readonly Photo[] }) {
  const ui = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLDivElement>(null);
  const say = useRef<HTMLParagraphElement>(null);
  const step = useRef<(by: number) => void>(() => {});
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = ref.current!;
    const moving = document.documentElement.classList.contains("motion");
    const wide = matchMedia("(min-width: 48rem)");
    // Wide screens hold every photograph three times round the drum, phones twice.
    const ring = () => photos.length * (wide.matches ? 3 : 2);
    let pos = 0;
    let vel = 0;
    let target = 0;
    let frame = 0;
    let last = 0;
    let hover = false;
    let focus = false;
    let drag: { x: number; from: number; t: number; card?: number; moved: boolean } | undefined;
    let touched = 0; // the last time a hand moved it: the clock waits a while after that

    const cards = [...el.children] as HTMLElement[];
    // What was last written to each card, so a frame touches only what changed.
    const was = cards.map(() => ({ d: "", hid: false }));
    let n = 0;
    let lim = 0;
    const setup = () => {
      n = ring();
      el.style.setProperty("--step", `${360 / n}deg`);
      // Past --lim a card has faded out; past a quarter turn it would sit behind the eye.
      lim = Math.min(parseFloat(getComputedStyle(el).getPropertyValue("--lim")) || n / 4, n / 4 - 0.5);
      was.forEach((w) => (w.d = ""));
    };
    // --d: each photograph's place from the front, wrapped round the ring (-n/2 to n/2).
    // Cards out of sight are hidden, so they never take a click and cost nothing to draw.
    const paint = () => {
      for (let k = 0; k < n; k++) { // phones hide the third copy
        const c = cards[k];
        const w = was[k];
        const d = wrap(k - pos, n);
        const hid = Math.abs(d) > lim;
        if (hid !== w.hid) {
          w.hid = hid;
          c.style.visibility = hid ? "hidden" : "";
        }
        if (hid) continue;
        const v = d.toFixed(3);
        if (v === w.d) continue;
        w.d = v;
        c.style.setProperty("--d", v);
        c.style.setProperty("--dn", v);
      }
    };
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      if (!drag) {
        // A critically damped spring (2 * sqrt(180) = 27): quick, and it lands without overshoot.
        vel += (180 * (target - pos) - 27 * vel) * dt;
        pos += vel * dt;
      }
      paint();
      if (drag || Math.abs(target - pos) > 0.001 || Math.abs(vel) > 0.01) {
        frame = requestAnimationFrame(tick);
      } else {
        pos = target;
        paint();
        frame = 0;
      }
    };
    const go = (to: number) => {
      target = to;
      if (!moving) {
        pos = to;
        return paint();
      }
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };
    // Screen readers hear where a hand moved it, never the clock.
    const tell = () => {
      const i = ((Math.round(target) % n) + n) % photos.length;
      say.current!.textContent = `Photograph ${i + 1} of ${photos.length}: ${photos[i][1]}`;
    };
    step.current = (by) => {
      touched = performance.now();
      go(Math.round(target) + by);
      tell();
    };
    setup();
    paint();

    const ac = new AbortController();
    const on = { signal: ac.signal };
    wide.addEventListener(
      "change",
      () => {
        setup();
        paint();
      },
      on
    );
    el.addEventListener(
      "pointerdown",
      (e) => {
        if (e.button) return;
        const card = (e.target as Element).closest<HTMLElement>("[data-k]");
        drag = { x: e.clientX, from: pos, t: e.timeStamp, card: card ? Number(card.dataset.k) : undefined, moved: false };
        vel = 0; // a press catches it mid-turn
        touched = performance.now();
        go(target);
      },
      on
    );
    addEventListener(
      "pointermove",
      (e) => {
        if (!drag) return;
        const dx = e.clientX - drag.x;
        if (!drag.moved && Math.abs(dx) < 6) return;
        drag.moved = true;
        const next = drag.from - dx / (el.clientWidth / (wide.matches ? 12 : 4));
        vel = vel * 0.5 + ((next - pos) / (Math.max(e.timeStamp - drag.t, 1) / 1000)) * 0.5;
        pos = next;
        drag.t = e.timeStamp;
        if (!moving) paint();
      },
      on
    );
    const up = (e: PointerEvent) => {
      if (!drag) return;
      const d = drag;
      drag = undefined;
      touched = performance.now();
      if (d.moved) {
        if (e.timeStamp - d.t > 80) vel = 0; // the hand stopped before letting go: no throw
        // Thrown: it carries on with the hand's speed, then lands on the nearest photograph.
        go(Math.round(pos + Math.max(-6, Math.min(6, vel * 0.3))));
      } else if (d.card !== undefined) {
        go(d.card + n * Math.round((pos - d.card) / n));
      } else {
        go(Math.round(pos));
      }
      tell();
    };
    addEventListener("pointerup", up, on);
    addEventListener("pointercancel", up, on);
    // A mouse over the drum or its buttons, or keyboard focus inside, holds it still.
    const box = ui.current!;
    box.addEventListener("pointerenter", (e) => (hover = e.pointerType === "mouse"), on);
    box.addEventListener("pointerleave", () => (hover = false), on);
    box.addEventListener("focusin", () => (focus = true), on);
    box.addEventListener("focusout", (e) => (focus = box.contains(e.relatedTarget as Node)), on);

    // The clock runs only while at least half the drum is on screen. Scrolled away it stops (nothing ticks
    // offscreen); back again, it waits one full beat, while the scroll motion plays back, then turns on.
    let auto = 0;
    const turn = () => {
      if (!hover && !focus && !drag && !document.hidden && el.dataset.paused !== "true" && performance.now() - touched > 8000)
        go(Math.round(target) + 1);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        clearInterval(auto);
        auto = moving && e.intersectionRatio >= 0.5 ? window.setInterval(turn, 2500) : 0;
      },
      { threshold: 0.5 }
    );
    io.observe(el);

    return () => {
      ac.abort();
      io.disconnect();
      clearInterval(auto);
      cancelAnimationFrame(frame);
    };
  }, [photos]);

  return (
    <div
      ref={ui}
      className="drum-ui"
      onKeyDown={(e) => {
        const by = e.key === "ArrowLeft" ? -1 : e.key === "ArrowRight" ? 1 : 0;
        if (!by) return;
        e.preventDefault();
        step.current(by);
      }}
    >
      {/* The fade lives on a wrapper: a mask on .drum itself would flatten its 3D. */}
      <div className="drum-fade">
      <div
        ref={ref}
        className="drum"
        data-paused={paused}
        role="group"
        aria-roledescription="carousel"
        aria-label="Photographs of the villa and Tangalle"
      >
        {[...photos, ...photos, ...photos].map(([name, alt], k) => {
          const copy = k >= photos.length;
          return (
            <div key={k} data-k={k} className={k >= 2 * photos.length ? "max-md:hidden" : undefined} style={{ "--d": wrap(k, 3 * photos.length), "--dn": wrap(k, 2 * photos.length) } as React.CSSProperties} aria-hidden={copy || undefined}>
              <Image
                src={`/villa/optimized/${name}.webp`}
                alt={copy ? "" : alt}
                fill
                sizes="(max-width: 48rem) 50vw, 20vw"
                draggable={false}
                priority={k === 0}
                {...(KEEP.has(name) ? { "data-keep": true } : {})}
              />
            </div>
          );
        })}
      </div>
      </div>
      <p ref={say} className="sr-only" aria-live="polite" />
      {/* Previous, pause, next: one group, the pause in the middle. */}
      <div className="drum-ctls">
        <button type="button" className="btn drum-ctl size-12 px-0" onClick={() => step.current(-1)} aria-label="Previous photograph">
          <ChevronLeft size={20} aria-hidden />
        </button>
        {/* Only a moving drum needs stopping. */}
        <button
          type="button"
          className="btn drum-ctl hidden size-12 px-0 [.motion_&]:inline-flex"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play the photographs" : "Pause the photographs"}
        >
          {/* The two icons trade places: one shrinks away as the other grows in. */}
          <span className="grid *:col-start-1 *:row-start-1 *:transition-[scale,opacity] *:duration-200" aria-hidden>
            <Pause size={18} className={paused ? "scale-50 opacity-0" : undefined} />
            <Play size={18} className={paused ? undefined : "scale-50 opacity-0"} />
          </span>
        </button>
        <button type="button" className="btn drum-ctl size-12 px-0" onClick={() => step.current(1)} aria-label="Next photograph">
          <ChevronRight size={20} aria-hidden />
        </button>
      </div>
    </div>
  );
}
