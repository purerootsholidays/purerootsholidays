import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Destination } from "@/lib/types";

/** Compact photo card used in the homepage destination slider. */
export function DestinationSlide({ destination }: { destination: Destination }) {
  const { slug, name } = destination;
  const image = destination.cardImage ?? destination.image;
  return (
    <Link
      href={`/destinations/${slug}`}
      className="group relative isolate flex h-[17rem] items-end justify-between gap-2 overflow-hidden rounded-[18px] bg-forest-deep p-3.5 text-white shadow-card"
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        // Landscape photos are cropped to a tall card, so ask for more width than the card itself.
        sizes="560px"
        className="-z-20 object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <span className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-linear-to-t from-forest-deep/95 to-transparent" />
      <h3 className="mb-1.5 text-xl leading-tight text-white">{name}</h3>
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-forest transition-colors group-hover:bg-forest group-hover:text-white">
        <ArrowRight size={18} aria-hidden="true" />
      </span>
    </Link>
  );
}
