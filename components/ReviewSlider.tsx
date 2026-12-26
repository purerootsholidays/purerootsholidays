"use client";

import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { Testimonial } from "@/lib/types";

const LONG_QUOTE = 260;

export function ReviewSlider({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const item = items[index];
  const isLong = item.quote.length > LONG_QUOTE;

  const show = (next: number) => {
    setIndex((next + items.length) % items.length);
    setExpanded(false);
  };

  const arrow =
    "grid size-11 cursor-pointer place-items-center rounded-full border border-white/35 transition-colors hover:bg-white hover:text-forest";

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Traveller reviews"
      className="flex min-h-[24rem] flex-1 flex-col rounded-[22px] bg-forest-deep p-6 text-white sm:p-8"
    >
      <figure aria-live="polite" className="flex flex-1 flex-col">
        <figcaption className="flex items-center gap-4">
          {item.avatar ? (
            <Image
              src={item.avatar.src}
              alt=""
              width={64}
              height={64}
              className="size-16 shrink-0 rounded-full object-cover ring-3 ring-gold"
            />
          ) : (
            <span aria-hidden="true" className="grid size-16 shrink-0 place-items-center rounded-full bg-beige font-display text-2xl text-forest ring-3 ring-gold">
              {item.name.charAt(0)}
            </span>
          )}
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block text-lg font-bold">{item.name}</span>
            <span className="block text-sm text-white/80">
              {item.location}, {item.trip}
            </span>
            {item.rating && (
              <span role="img" aria-label={`${item.rating} out of 5 stars`} className="mt-1.5 flex gap-0.5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star
                    key={n}
                    size={17}
                    aria-hidden="true"
                    className={n <= (item.rating ?? 0) ? "fill-[#f7d439] text-[#f7d439]" : "text-white/40"}
                  />
                ))}
              </span>
            )}
          </span>
          <Quote size={48} aria-hidden="true" className="hidden shrink-0 rotate-180 fill-gold text-gold sm:block" />
        </figcaption>
        {item.isPlaceholder && (
          <p className="mt-4 self-start rounded-md bg-beige px-2.5 py-1 text-sm font-semibold text-forest">
            Sample, hidden on the live site
          </p>
        )}
        <blockquote className={`mt-4 leading-relaxed text-white/95 ${isLong && !expanded ? "line-clamp-4" : ""}`}>
          {item.quote}
        </blockquote>
        {isLong && (
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            className="mt-1 cursor-pointer self-start py-1 font-semibold text-beige hover:underline"
          >
            {expanded ? "Show less" : "Read more"}
          </button>
        )}
        {item.photos && (
          <ul className="mt-5 flex gap-2.5">
            {item.photos.slice(0, 4).map((photo) => (
              <li key={photo.src} className="relative aspect-square w-[4.5rem] overflow-hidden rounded-[12px] ring-1 ring-white/40">
                <Image src={photo.src} alt={photo.alt} fill sizes="140px" className="object-cover" />
              </li>
            ))}
          </ul>
        )}
      </figure>
      {items.length > 1 && (
        <div className="mt-6 flex items-center justify-between border-t border-white/20 pt-5">
          <div aria-hidden="true" className="flex gap-2">
            {items.map((_, i) => (
              <span key={i} className={`h-2 rounded-full transition-all ${i === index ? "w-6 bg-beige" : "w-2 bg-white/35"}`} />
            ))}
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => show(index - 1)} aria-label="Previous review" className={arrow}>
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button type="button" onClick={() => show(index + 1)} aria-label="Next review" className={arrow}>
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
