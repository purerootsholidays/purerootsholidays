import { getDestination } from "@/data/destinations";
import { formatAltitude } from "@/lib/format";
import type { ItineraryDay } from "@/lib/types";

const WIDTH = 1000;
const HEIGHT = 150;
const y = (altitude: number) => 128 - ((altitude - 1300) / 1700) * 108;

/** The tour drawn as an elevation profile: one column per day, at that day's altitude. */
export function RouteProfile({ itinerary }: { itinerary: ItineraryDay[] }) {
  const stops = itinerary.map((day) => {
    const place = getDestination(day.place);
    if (!place) throw new Error(`Unknown destination "${day.place}" in itinerary`);
    return { name: place.name, altitude: place.altitude };
  });
  const column = WIDTH / stops.length;
  const points = stops.map((stop, i) => ({ x: (i + 0.5) * column, y: y(stop.altitude) }));
  const line = [{ x: 0, y: points[0].y }, ...points, { x: WIDTH, y: points[points.length - 1].y }]
    .map((p) => `${p.x} ${p.y.toFixed(1)}`)
    .join(" L ");

  return (
    <figure>
      <div className="overflow-x-auto rounded-[20px] bg-beige/60" tabIndex={0} role="group" aria-label="Altitude by day">
        <div style={{ minWidth: `${stops.length * 6}rem` }}>
          <div className="relative">
            <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none" aria-hidden="true" className="block h-32 w-full sm:h-36">
              <path d={`M 0 ${HEIGHT} L ${line} L ${WIDTH} ${HEIGHT} Z`} className="fill-sage/35" />
              <path d={`M ${line}`} className="fill-none stroke-forest" strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
            </svg>
            {points.map((p, i) => (
              <span
                key={i}
                aria-hidden="true"
                className="absolute size-3 -translate-1/2 rounded-full border-[2.5px] border-forest bg-white"
                style={{ left: `${(p.x / WIDTH) * 100}%`, top: `${(p.y / HEIGHT) * 100}%` }}
              />
            ))}
          </div>
          <ol className="grid bg-sage/35 pt-1 pb-4" style={{ gridTemplateColumns: `repeat(${stops.length}, 1fr)` }}>
            {stops.map((stop, i) => (
              <li key={i} className="px-1 text-center leading-tight">
                <span className="block text-sm text-ink">Day {i + 1}</span>
                <span className="block text-[0.95rem] font-semibold text-forest">{stop.name}</span>
                <span className="block text-sm text-ink tabular-nums">{formatAltitude(stop.altitude)}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <figcaption className="mt-2 text-sm text-ink-soft">Main stop each day, with approximate altitude.</figcaption>
    </figure>
  );
}
