"use client";

import { inject, useFirstInteraction } from "./GTM";

// Microsoft Clarity (heatmaps and session recordings). Production only, so
// local and preview sessions are not recorded.
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID || "zmkvf3afn0";

export function Clarity() {
  useFirstInteraction(() => {
    if (process.env.NODE_ENV !== "production") return;
    const w = window as unknown as { clarity?: { (...a: unknown[]): void; q?: unknown[] } };
    w.clarity ||= function (...a: unknown[]) {
      (w.clarity!.q ||= []).push(a);
    };
    inject(`https://www.clarity.ms/tag/${CLARITY_ID}?ref=bwt`);
  });
  return null;
}
