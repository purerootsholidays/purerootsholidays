import { Check, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { formatDuration, formatPrice } from "@/lib/format";
import type { TourPackage } from "@/lib/types";
import { InquiryButton } from "./InquiryButton";

/** Only what a card shows, so filters do not ship full itineraries to the browser. */
export type PackageCardData = Pick<
  TourPackage,
  "slug" | "title" | "badge" | "nights" | "days" | "priceFrom" | "image" | "cardText" | "highlights" | "destinations"
> & { destinationNames: string[] };

export function PackageCard({ tour }: { tour: PackageCardData }) {
  const href = `/kashmir-packages/${tour.slug}`;
  return (
    <article className="group relative flex h-full flex-col rounded-[22px] bg-white p-2 shadow-card ring-1 ring-forest/10 transition-shadow duration-300 hover:shadow-[0_24px_48px_-20px_rgb(23_75_50/0.4)] hover:ring-forest/25">
      <div className="relative isolate flex h-44 flex-col justify-between overflow-hidden rounded-[15px] bg-forest-deep p-3 text-white">
        <Image
          src={tour.image.src}
          alt={tour.image.alt}
          fill
          sizes="(min-width: 1024px) 440px, (min-width: 640px) 55vw, 105vw"
          className="-z-20 object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-forest-deep/95 via-forest-deep/45 via-45% to-transparent to-80%" />
        <div className="flex items-start justify-between gap-2 text-sm leading-tight font-semibold">
          {tour.badge && <span className="rounded-md bg-beige px-2 py-1 text-forest">{tour.badge}</span>}
          <span className="ml-auto flex items-center gap-1.5 rounded-md bg-forest-deep/80 px-2 py-1">
            <Clock size={14} aria-hidden="true" />
            {formatDuration(tour.nights, tour.days)}
          </span>
        </div>
        <h3 className="px-0.5 text-[1.35rem] leading-tight text-white">
          <Link href={href} className="after:absolute after:inset-0 after:content-['']">
            {tour.title}
          </Link>
        </h3>
      </div>

      <div className="flex flex-1 flex-col px-2 pt-3">
        <ul aria-label="Route" className="flex flex-wrap items-center gap-y-1 text-[0.95rem] leading-snug font-semibold text-forest">
          {tour.destinationNames.map((name, i) => (
            <li key={name} className="flex items-center">
              {name}
              {i < tour.destinationNames.length - 1 && (
                <span aria-hidden="true" className="mx-1.5 h-px w-2.5 bg-gold" />
              )}
            </li>
          ))}
        </ul>
        <p className="mt-1 text-[0.98rem] leading-snug text-ink-soft lg:min-h-[2.75em]">{tour.cardText}</p>
        <ul className="mt-2 mb-3 grid gap-0.5 text-[0.95rem] leading-snug">
          {tour.highlights.slice(0, 3).map((highlight) => (
            <li key={highlight} className="flex items-start gap-2">
              <Check size={17} aria-hidden="true" className="mt-0.5 shrink-0 text-gold-ink" />
              {highlight}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-2.5 rounded-[15px] bg-beige/55 p-2.5">
        <p className="leading-tight">
          <span className="block font-display text-2xl leading-none text-forest">
            <span className="mr-1.5 font-sans text-sm text-ink-soft">From</span>
            {formatPrice(tour.priceFrom)}
          </span>
          <span className="mt-1 block text-sm text-ink-soft">
            {siteConfig.pricing.isIndicative ? "per person, indicative" : "per person"}
          </span>
        </p>
        <div className="relative z-10 flex grow justify-end gap-2">
          <Link href={href} className="btn btn-outline px-3" aria-label={`View package: ${tour.title}`}>
            Details
          </Link>
          <InquiryButton
            packageTitle={tour.title}
            href={`${href}#inquiry`}
            className="btn btn-primary grow px-3 xl:grow-0"
            label={`Send inquiry: ${tour.title}`}
          />
        </div>
      </div>
    </article>
  );
}
