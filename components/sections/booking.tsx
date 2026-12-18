"use client";
import { ArrowUpRight, CalendarDays, X } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { calendar, booking, sections } from "@/data/portfolio";
import { Calendar } from "@/components/ui/calendar";

export function Booking() {
  const [open, setOpen] = useState(false);
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    if (open) section.current?.scrollIntoView({ block: "start" });
  }, [open]);
  return (
    <section ref={section} className="wrap booking" id="book" tabIndex={-1} aria-labelledby="bookTitle">
      <div className="callRow">
        <h2 id="bookTitle">{calendar.description}</h2>
        <a className="btn mobileBooking" href={booking} target="_blank" rel="noopener noreferrer">
          {sections[5][1]} <ArrowUpRight size={16} />
        </a>
        <button className="btn inlineBooking" aria-expanded={open} aria-controls="bookingSlot"
          onClick={() => setOpen(!open)}>
          {open ? <X size={16} /> : <CalendarDays size={16} />}
          {open ? calendar.hide : sections[5][1]}
        </button>
      </div>
      <div id="bookingSlot" hidden={!open}>
        {open && <>
          <a className="directLink" href={booking} rel="noopener noreferrer" target="_blank">
            {calendar.link} <ArrowUpRight size={16} />
          </a>
          <Calendar />
        </>}
      </div>
    </section>
  );
}
