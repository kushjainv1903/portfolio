"use client";
import type { CalendarProps } from "./activity-calendar";
import { useState } from "react";
import { activity as a } from "@/data/portfolio";
import { DAY, iso, dateLabel } from "@/lib/github";
const monthFormatter = new Intl.DateTimeFormat("en-GB", {
  month: "short",
  timeZone: "UTC",
});
const month = (isoDate: string) =>
  monthFormatter.format(new Date(isoDate)).slice(0, 3);
export function Heatmap({ start, counts, levels }: CalendarProps) {
  const [selected, select] = useState(counts.length - 1);
  const [showDetail, setShowDetail] = useState(false);
  const first = Date.parse(start);
  const offset = new Date(first).getUTCDay();
  const columns = Math.ceil((counts.length + offset) / 7);
  const half = Math.ceil(columns / 2);
  const date = (i: number) => iso(first + i * DAY);
  const format = (i: number) =>
    dateLabel(date(i)) +
    " · " +
    counts[i] +
    " " +
    (counts[i] === 1 ? a.contribution : a.contributions);
  return (
    <>
      <p id="heatHint" className="sr-only">{a.legend}</p>
      <div
        className="calendarGrid"
        role="slider"
        tabIndex={0}
        aria-label={a.explore}
        aria-valuemin={0}
        aria-valuemax={counts.length - 1}
        aria-valuenow={selected}
        aria-valuetext={format(selected)}
        aria-describedby="heatHint"
        onFocus={() => setShowDetail(true)}
        onBlur={() => setShowDetail(false)}
        onPointerLeave={() => setShowDetail(false)}
        onKeyDown={(e) => {
          if (e.key === "Escape") setShowDetail(false);
          const moves: Record<string, number> = {
            ArrowDown: 1,
            ArrowUp: -1,
            ArrowRight: 7,
            ArrowLeft: -7,
            Home: -selected,
            End: counts.length - 1 - selected,
          };
          if (Object.hasOwn(moves, e.key)) {
            e.preventDefault();
            setShowDetail(true);
            select(
              Math.max(0, Math.min(counts.length - 1, selected + moves[e.key])),
            );
          }
        }}
      >
        {[0, half].map((col) => {
          const size = Math.min(half, columns - col);
          return (
            <div
              key={col}
              className="heatHalf"
              aria-hidden
              style={{
                flex: size,
                gridTemplateColumns: "repeat(" + size + ",minmax(0,1fr))",
              }}
            >
              {Array.from({ length: size }, (_, j) => {
                // Label each month on its first Sunday. Leave room for three letters.
                const index = Math.max(0, (j + col) * 7 - offset);
                const label = month(date(index));
                if (index === 0) {
                  if (label !== month(date(14 - offset))) return null;
                } else if (label === month(date(Math.max(0, index - 7)))) {
                  return null;
                }
                return (
                  <span
                    className="month"
                    key={j}
                    style={{
                      gridColumn: j + 1,
                      justifySelf: j === size - 1 ? "end" : "start",
                    }}
                  >
                    {label}
                  </span>
                );
              })}
              {Array.from({ length: size * 7 }, (_, j) => {
                const i = col * 7 + j - offset;
                if (i < 0 || i >= counts.length) return null;
                const active = showDetail && selected === i;
                const column = Math.floor(j / 7);
                const inspect = () => {
                  select(i);
                  setShowDetail(true);
                };
                return (
                  <span
                    key={i}
                    className="day"
                    style={{
                      gridRow: 2 + (j % 7),
                      gridColumn: 1 + column,
                    }}
                    data-intensity={levels[i]}
                    data-active={active}
                    onPointerEnter={inspect}
                    onClick={inspect}
                  >
                    {active && (
                      <span
                        className="dayDetail"
                        style={{
                          left: `clamp(0px, ${((column + 0.5) / size) * 100}% - 105px, 100% - 210px)`,
                        }}
                      >
                        {format(i)}
                      </span>
                    )}
                  </span>
                );
              })}
            </div>
          );
        })}
      </div>
    </>
  );
}
