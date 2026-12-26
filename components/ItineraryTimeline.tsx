import { BedDouble, Plus } from "lucide-react";
import { getDestination } from "@/data/destinations";
import type { ItineraryDay } from "@/lib/types";

export function ItineraryTimeline({ itinerary }: { itinerary: ItineraryDay[] }) {
  return (
    <ol className="grid gap-3">
      {itinerary.map((day, i) => (
        <li key={day.title} className="relative grid grid-cols-[2.75rem_minmax(0,1fr)] gap-3 sm:gap-4">
          {i < itinerary.length - 1 && (
            <span aria-hidden="true" className="absolute top-6 -bottom-9 left-[calc(1.375rem-1px)] w-0.5 bg-sage/40" />
          )}
          <span
            aria-hidden="true"
            className="relative mt-3 grid size-11 place-items-center rounded-full bg-forest font-display text-lg leading-none text-white ring-4 ring-mist"
          >
            {i + 1}
          </span>
          <details open={i === 0} className="accordion rounded-[16px] bg-white ring-1 ring-forest/10 open:shadow-card">
            <summary className="px-4 py-3.5 sm:px-5">
              <span>
                <span className="block text-sm text-ink-soft">
                  Day {i + 1}, {getDestination(day.place)?.name}
                </span>
                <span className="block text-lg leading-snug font-semibold text-forest">{day.title}</span>
              </span>
              <Plus size={20} aria-hidden="true" className="accordion-icon self-center" />
            </summary>
            <div className="px-4 pb-4 sm:px-5 sm:pb-5">
              <p className="max-w-[65ch] text-ink-soft">{day.text}</p>
              {day.overnight && (
                <p className="mt-3 inline-flex items-center gap-2 rounded-md bg-beige/60 px-3 py-1.5 text-[0.95rem] leading-snug font-medium">
                  <BedDouble size={17} aria-hidden="true" className="shrink-0 text-forest" /> Night in {day.overnight}
                </p>
              )}
            </div>
          </details>
        </li>
      ))}
    </ol>
  );
}
