"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { CalendarDays, MapPin, MessageCircle, Phone, X } from "lucide-react";
import { PHONE, enquiryLink } from "@/lib/enquiry";

const WHATSAPP = enquiryLink({ about: "availability" });

// One floating button, every width: WhatsApp, a call, the dates form and the way here.
// The menu is a native popover, so Esc, a tap outside and focus return come from the browser.
// It steps aside while a dates form ([data-nofab]) is on screen: that form is the same action.
export function Fab() {
  const path = usePathname();
  const box = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const dates = path.startsWith("/stays") ? "/stays#dates" : "/#dates";

  useEffect(() => {
    const el = box.current!;
    const seen = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) seen.add(e.target);
        else seen.delete(e.target);
      }
      const away = seen.size > 0;
      el.toggleAttribute("data-away", away);
      el.inert = away;
      if (away) menu.current?.hidePopover();
      // A form only counts once it reaches the upper three quarters: a sliver at the foot of the first screen does not.
    }, { rootMargin: "0px 0px -25% 0px" });
    document.querySelectorAll("[data-nofab]").forEach((f) => io.observe(f));
    return () => io.disconnect();
  }, [path]);

  const close = () => menu.current?.hidePopover();

  return (
    <div ref={box} className="fab">
      <div ref={menu} id="fab-menu" popover="auto" className="fab-menu" aria-label="Contact and booking">
        <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" onClick={close}>
          <MessageCircle size={20} aria-hidden />
          WhatsApp us
        </a>
        <a href={`tel:${PHONE}`} onClick={close}>
          <Phone size={20} aria-hidden />
          Call the hosts
        </a>
        <Link href={dates} onClick={close}>
          <CalendarDays size={20} aria-hidden />
          Check dates
        </Link>
        <Link href="/visit" onClick={close}>
          <MapPin size={20} aria-hidden />
          Find us
        </Link>
      </div>
      <button type="button" popoverTarget="fab-menu" className="fab-btn" aria-label="Contact and booking">
        {/* The two icons trade places as the menu opens. */}
        <MessageCircle size={24} aria-hidden data-icon="closed" />
        <X size={24} aria-hidden data-icon="open" />
      </button>
    </div>
  );
}
