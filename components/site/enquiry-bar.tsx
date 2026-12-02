"use client";

import { useState } from "react";
import { buildWhatsAppUrl } from "@/lib/utils";
import { trackContact } from "@/lib/analytics";
import { useToday } from "@/hooks/use-today";

const nextDay = (iso: string) => {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
};

const nice = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

/** The message the host receives. Exported so it can be checked. */
export function enquiryMessage(arrive: string, leave: string, guests: number) {
  const who = `${guests} guest${guests === 1 ? "" : "s"}`;
  if (!arrive || !leave)
    return `Hello, I would like to check availability at Lake View Villa Tangalle for ${who}.`;
  return `Hello, is Lake View Villa Tangalle free from ${nice(arrive)} to ${nice(leave)} for ${who}?`;
}

// Dates and guests compose a WhatsApp message; the link works before any date is chosen.
export function EnquiryBar({ id = "dates" }: { id?: string }) {
  const today = useToday();
  const [arrive, setArrive] = useState("");
  const [leave, setLeave] = useState("");
  const [guests, setGuests] = useState(2);

  const minLeave = arrive ? nextDay(arrive) : today;
  const url = buildWhatsAppUrl(enquiryMessage(arrive, leave, guests));

  return (
    <form
      id={id}
      className="grid grid-cols-2 items-end gap-3 md:grid-cols-[1fr_1fr_7rem_auto]"
      onSubmit={(e) => e.preventDefault()}
    >
      <label className="field">
        <span>Arrival</span>
        <input
          type="date"
          value={arrive}
          min={today || undefined}
          onChange={(e) => {
            const v = e.target.value;
            setArrive(v);
            if (v && leave && leave <= v) setLeave(nextDay(v));
          }}
        />
      </label>
      <label className="field">
        <span>Departure</span>
        <input
          type="date"
          value={leave}
          min={minLeave || undefined}
          onChange={(e) => setLeave(e.target.value)}
        />
      </label>
      <label className="field max-md:col-span-2">
        <span>Guests</span>
        <select value={guests} onChange={(e) => setGuests(Number(e.target.value))}>
          {[1, 2, 3, 4].map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </label>
      <a
        className="btn btn-book max-md:col-span-2"
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackContact("whatsapp", url, "Check dates on WhatsApp")}
      >
        Check dates on WhatsApp
      </a>
    </form>
  );
}
