"use client";

import { Search } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import type { PackageCardData } from "./PackageCard";
import { PackageGrid } from "./PackageGrid";

type Option = { value: string; label: string };

const durations: (Option & { test: (days: number) => boolean })[] = [
  { value: "5", label: "Up to 5 days", test: (days) => days <= 5 },
  { value: "6", label: "6 days", test: (days) => days === 6 },
  { value: "7", label: "7 days or more", test: (days) => days >= 7 },
];

/** Filters live in the URL, so a filtered list can be shared or linked to. */
export function PackageExplorer({ tours, destinations }: { tours: PackageCardData[]; destinations: Option[] }) {
  const params = useSearchParams();
  const query = params.get("q") ?? "";
  const destination = params.get("destination") ?? "";
  const duration = params.get("duration") ?? "";

  // Local copy keeps typing instant while the URL catches up.
  const [searchText, setSearchText] = useState(query);

  const update = (changes: Record<string, string>) => {
    const next = new URLSearchParams(window.location.search);
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    const search = next.toString();
    window.history.replaceState(null, "", search ? `?${search}` : window.location.pathname);
  };

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const durationTest = durations.find((d) => d.value === duration)?.test;
  const results = tours.filter((tour) => {
    const haystack = [tour.title, tour.cardText, tour.badge, ...tour.destinationNames, ...tour.highlights]
      .join(" ")
      .toLowerCase();
    return (
      words.every((word) => haystack.includes(word)) &&
      (!destination || tour.destinations.includes(destination)) &&
      (!durationTest || durationTest(tour.days))
    );
  });
  const isFiltered = Boolean(query || destination || duration);

  return (
    <>
      <form
        role="search"
        aria-label="Filter packages"
        onSubmit={(event) => event.preventDefault()}
        className="mb-6 grid gap-4 rounded-[20px] bg-beige/60 p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-[1.6fr_1fr_1fr]"
      >
        <div className="sm:col-span-2 lg:col-span-1">
          <label htmlFor="package-search" className="mb-1.5 block text-[0.95rem] font-semibold">
            Search
          </label>
          <div className="relative">
            <Search size={18} aria-hidden="true" className="absolute top-1/2 left-3.5 -translate-y-1/2 text-ink-soft" />
            <input
              id="package-search"
              type="search"
              value={searchText}
              onChange={(event) => {
                setSearchText(event.target.value);
                update({ q: event.target.value });
              }}
              placeholder="Snow, houseboat, family"
              className="field pl-10"
            />
          </div>
        </div>
        <div>
          <label htmlFor="package-destination" className="mb-1.5 block text-[0.95rem] font-semibold">
            Destination
          </label>
          <select
            id="package-destination"
            value={destination}
            onChange={(event) => update({ destination: event.target.value })}
            className="field"
          >
            <option value="">All destinations</option>
            {destinations.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="package-duration" className="mb-1.5 block text-[0.95rem] font-semibold">
            Duration
          </label>
          <select
            id="package-duration"
            value={duration}
            onChange={(event) => update({ duration: event.target.value })}
            className="field"
          >
            <option value="">Any duration</option>
            {durations.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </form>

      <div className="mb-5 flex min-h-8 flex-wrap items-center gap-x-5 gap-y-1">
        <p role="status" className="text-ink-soft">
          {results.length === 1 ? "1 package" : `${results.length} packages`}
        </p>
        {isFiltered && (
          <button
            type="button"
            onClick={() => {
              setSearchText("");
              update({ q: "", destination: "", duration: "" });
            }}
            className="text-link cursor-pointer"
          >
            Clear filters
          </button>
        )}
      </div>

      {results.length === 0 && (
        <p className="mb-6 max-w-xl text-lg">
          No package matches these filters. Try fewer filters, or ask us to plan the trip for you.
        </p>
      )}
      <PackageGrid tours={results} withCustomTrip />
    </>
  );
}
