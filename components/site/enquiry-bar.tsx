"use client";

import { useState } from "react";
import { enquiryLink } from "@/lib/enquiry";
import { useToday } from "@/hooks/use-today";

const nextDay = (iso: string) => {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
};

// Dates and guests compose a WhatsApp message; the link works before any date is chosen.
export function EnquiryBar({ id = "dates" }: { id?: string }) {
  const today = useToday();
  const [arrive, setArrive] = useState("");
  const [leave, setLeave] = useState("");
  const [guests, setGuests] = useState(2);

  // Shown and sent: today and tomorrow until the guest picks. The server renders them empty
  // (useToday is "" there), so the page stays prerendered.
  const from = arrive || today;
  const minLeave = from && nextDay(from);
  const to = leave && leave > from ? leave : minLeave;
  const url = enquiryLink({ about: "dates", arrive: from, leave: to, guests });

  return (
    <form
      id={id}
      data-nofab
      className="grid scroll-mt-11 grid-cols-2 items-end gap-3 md:grid-cols-[1fr_1fr_7rem_auto]"
      onSubmit={(e) => e.preventDefault()}
    >
      <label className="field">
        <span>Arrival</span>
        <input
          type="date"
          value={from}
          min={today || undefined}
          onChange={(e) => setArrive(e.target.value)}
        />
      </label>
      <label className="field">
        <span>Departure</span>
        <input
          type="date"
          value={to}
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
      >
        Check dates on WhatsApp
      </a>
    </form>
  );
}
