"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

type Photo = readonly [name: string, alt: string];

const wrap = (d: number, n: number) => (((d % n) + n * 1.5) % n) - n / 2;

// Photographs on the inside of a turning drum (styles: .drum in globals.css). It steps one photograph
// every few seconds and lands on a spring; a drag throws it, a tap brings a photograph to the front.
export function Drum({ photos }: { photos: readonly Photo[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const step = useRef<(by: number) => void>(() => {});
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = ref.current!;
    const moving = document.documentElement.classList.contains("motion");
    const wide = matchMedia("(min-width: 48rem)");
    // Wide screens hold every photograph twice round the drum, phones once.
    const ring = () => photos.length * (wide.matches ? 2 : 1);
    let pos = moving ? -3 : 0; // spins in on load, three photographs
    let vel = 0;
    let target = 0;
    let frame = 0;
    let last = 0;
    let hover = false;
    let seen = false;
    let drag: { x: number; from: number; t: number; card?: number; moved: boolean } | undefined;
    let touched = 0; // the last time a hand moved it: the clock waits a while after that

    const cards = [...el.children] as HTMLElement[];
    // --d: each photograph's place from the front, wrapped round the ring (-n/2 to n/2).
    // Those past a quarter turn would sit behind the eye: hidden, so they never take a click.
    const paint = () => {
      const n = ring();
      el.style.setProperty("--step", `${360 / n}deg`);
      for (const [k, c] of cards.entries()) {
        const d = wrap(k - pos, n);
        c.style.setProperty("--d", d.toFixed(3));
        c.style.setProperty("--dn", d.toFixed(3));
        c.style.visibility = Math.abs(d) > n / 4 - 0.5 ? "hidden" : "";
      }
    };
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      if (!drag) {
        // A spring just under critical damping (ratio 0.7): it lands with the slightest give, no wobble.
        vel += (180 * (target - pos) - 19 * vel) * dt;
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
    step.current = (by) => {
      touched = performance.now();
      go(Math.round(target) + by);
    };
    go(0);

    const ac = new AbortController();
    const on = { signal: ac.signal };
    wide.addEventListener("change", paint, on);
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
        const next = drag.from - dx / (el.clientWidth / (wide.matches ? 9 : 4));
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
        const n = ring();
        go(d.card + n * Math.round((pos - d.card) / n));
      } else {
        go(Math.round(pos));
      }
    };
    addEventListener("pointerup", up, on);
    addEventListener("pointercancel", up, on);
    el.addEventListener("pointerenter", (e) => (hover = e.pointerType === "mouse"), on);
    el.addEventListener("pointerleave", () => (hover = false), on);

    const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting));
    io.observe(el);
    const auto = setInterval(() => {
      if (moving && seen && !hover && !drag && !document.hidden && el.dataset.paused !== "true" && performance.now() - touched > 5000) go(Math.round(target) + 1);
    }, 3000);

    return () => {
      ac.abort();
      io.disconnect();
      clearInterval(auto);
      cancelAnimationFrame(frame);
    };
  }, [photos]);

  return (
    <div
      className="flex flex-col items-center gap-[clamp(0.75rem,2svh,1.5rem)]"
      onKeyDown={(e) => {
        const by = e.key === "ArrowLeft" ? -1 : e.key === "ArrowRight" ? 1 : 0;
        if (!by) return;
        e.preventDefault();
        step.current(by);
      }}
    >
      <div
        ref={ref}
        className="drum w-full"
        data-paused={paused}
        role="group"
        aria-roledescription="carousel"
        aria-label="Photographs of the villa and Tangalle"
      >
        {[...photos, ...photos].map(([name, alt], k) => {
          const copy = k >= photos.length;
          return (
            <div key={k} data-k={k} className={copy ? "max-md:hidden" : undefined} style={{ "--d": wrap(k, 2 * photos.length), "--dn": wrap(k, photos.length) } as React.CSSProperties} aria-hidden={copy || undefined}>
              <Image
                src={`/villa/optimized/${name}.webp`}
                alt={copy ? "" : alt}
                fill
                sizes="(max-width: 48rem) 45vw, 20vw"
                draggable={false}
                priority={k === 0}
                {...(name === "villa_img_02" ? { "data-keep": true } : {})}
              />
            </div>
          );
        })}
      </div>
      <div className="flex gap-2">
        <button type="button" className="btn size-12 px-0" onClick={() => step.current(-1)} aria-label="Previous photograph">
          <ChevronLeft size={20} aria-hidden />
        </button>
        {/* Only a moving drum needs stopping. */}
        <button
          type="button"
          className="btn hidden size-12 px-0 [.motion_&]:inline-flex"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play the photographs" : "Pause the photographs"}
        >
          {/* The two icons trade places: one shrinks away as the other grows in. */}
          <span className="grid *:col-start-1 *:row-start-1 *:transition-[scale,opacity] *:duration-200" aria-hidden>
            <Pause size={18} className={paused ? "scale-50 opacity-0" : undefined} />
            <Play size={18} className={paused ? undefined : "scale-50 opacity-0"} />
          </span>
        </button>
        <button type="button" className="btn size-12 px-0" onClick={() => step.current(1)} aria-label="Next photograph">
          <ChevronRight size={20} aria-hidden />
        </button>
      </div>
    </div>
  );
}
