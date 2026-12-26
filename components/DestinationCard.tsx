import Image from "next/image";
import Link from "next/link";
import { formatAltitude } from "@/lib/format";
import type { Destination } from "@/lib/types";

export function DestinationCard({ destination }: { destination: Destination }) {
  const { slug, name, altitude, cardText } = destination;
  const image = destination.cardImage ?? destination.image;
  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-beige">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 1024px) 290px, (min-width: 352px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-forest-deep/85 via-forest-deep/10 to-transparent" />
        <div className="absolute inset-x-3 bottom-3 text-white sm:inset-x-4 sm:bottom-4">
          <h3 className="text-xl text-white sm:text-2xl">{name}</h3>
          <p className="text-sm text-white/90">Around {formatAltitude(altitude)}</p>
        </div>
      </div>
      <p className="mt-3.5 flex-1 leading-snug text-ink-soft">{cardText}</p>
      <Link
        href={`/destinations/${slug}`}
        aria-label={`Explore ${name}`}
        className="text-link mt-2.5 self-start after:absolute after:inset-0 after:content-['']"
      >
        Explore Destination
      </Link>
    </article>
  );
}
