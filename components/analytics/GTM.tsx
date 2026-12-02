"use client";

import { useEffect } from "react";

// Runs `load` once, on the visitor's first click, scroll, key or touch.
// Third-party scripts wait for it, so they never compete with the first paint.
export function useFirstInteraction(load: () => void) {
  useEffect(() => {
    const events = ["click", "scroll", "keydown", "touchstart"] as const;
    const run = () => {
      events.forEach((e) => removeEventListener(e, run));
      load();
    };
    events.forEach((e) => addEventListener(e, run, { passive: true }));
    return () => events.forEach((e) => removeEventListener(e, run));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

export function inject(src: string) {
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

export function GTM() {
  const id = process.env.NEXT_PUBLIC_GTM_ID;

  useFirstInteraction(() => {
    if (!id) return;
    const w = window as unknown as { dataLayer?: unknown[] };
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    inject(`https://www.googletagmanager.com/gtm.js?id=${id}`);
  });

  return null;
}
