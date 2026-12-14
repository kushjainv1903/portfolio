import { ArrowUpRight } from "lucide-react";
import { calendar, booking } from "@/data/portfolio";
import { Section } from "@/components/ui/section";
import { Calendar } from "@/components/ui/calendar";
export function Booking() {
  return (
    <Section id="book">
      <div className="flex justify-between gap-5 flex-wrap items-center mb-8">
        <p className="text-lg text-muted">{calendar.description}</p>
        <a
          className="btn"
          href={booking}
          rel="noopener noreferrer"
          target="_blank"
        >
          {calendar.link}
          <ArrowUpRight size={17} />
        </a>
      </div>
      <Calendar />
    </Section>
  );
}
