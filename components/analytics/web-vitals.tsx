"use client";

import { useEffect } from "react";
import type { Metric } from "web-vitals";

type Report = Pick<Metric, "name" | "value" | "rating"> & { url: string };

// Core Web Vitals from real visits, sent to /api/metrics. Metrics are held and sent together in one
// beacon when the tab is hidden (the moment web-vitals finalises CLS and INP), not one request each.
export function WebVitals() {
  useEffect(() => {
    let queue: Report[] = [];
    const flush = () => {
      if (document.visibilityState !== "hidden" || !queue.length) return;
      const body = JSON.stringify({ metrics: queue });
      queue = [];
      if (!navigator.sendBeacon?.("/api/metrics", body)) {
        fetch("/api/metrics", { method: "POST", body, keepalive: true }).catch(() => {});
      }
    };
    // The path only: no query string or hash, which could carry personal details.
    const add = (m: Metric) => queue.push({ name: m.name, value: Math.round(m.value * 1000) / 1000, rating: m.rating, url: location.pathname });

    addEventListener("visibilitychange", flush);
    addEventListener("pagehide", flush);
    // Loaded once the page is idle, so measuring never competes with the first paint.
    const start = () =>
      import("web-vitals").then(({ onCLS, onINP, onFCP, onLCP, onTTFB }) => {
        for (const on of [onCLS, onINP, onFCP, onLCP, onTTFB]) on(add);
      });
    const idle = "requestIdleCallback" in window ? requestIdleCallback(start, { timeout: 4000 }) : setTimeout(start, 2000);

    return () => {
      removeEventListener("visibilitychange", flush);
      removeEventListener("pagehide", flush);
      if ("cancelIdleCallback" in window) cancelIdleCallback(idle as number);
      else clearTimeout(idle as ReturnType<typeof setTimeout>);
    };
  }, []);

  return null;
}
