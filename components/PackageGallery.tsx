import Image from "next/image";
import Link from "next/link";
import type { Destination, TourPackage } from "@/lib/types";

/** The package photo beside up to four of the places it visits. */
export function PackageGallery({ tour, places }: { tour: TourPackage; places: Destination[] }) {
  // Srinagar goes last, so it is the one left out when a tour has five stops.
  const tiles = [...places.filter((p) => p.slug !== "srinagar"), ...places.filter((p) => p.slug === "srinagar")].slice(0, 4);
  // With three places the first tile takes a full row, and with two each does.
  const isWide = (i: number) => tiles.length === 2 || (tiles.length === 3 && i === 0);
  return (
    <div className="grid gap-2.5 lg:h-[21rem] lg:grid-cols-[1.45fr_1fr] lg:gap-3">
      <div className="relative h-56 overflow-hidden rounded-[20px] bg-beige sm:h-80 lg:h-auto">
        <Image
          src={tour.image.src}
          alt={tour.image.alt}
          fill
          preload
          fetchPriority="high"
          sizes="(min-width: 1024px) 700px, 100vw"
          className="object-cover"
        />
      </div>
      <ul className="grid grid-cols-2 gap-2.5 lg:grid-rows-2 lg:gap-3">
        {tiles.map((place, i) => {
          const image = place.cardImage ?? place.image;
          return (
            <li key={place.slug} className={isWide(i) ? (tiles.length === 2 ? "lg:col-span-2" : "col-span-2") : ""}>
              <Link
                href={`/destinations/${place.slug}`}
                className="group relative isolate block h-28 overflow-hidden rounded-[16px] bg-beige sm:h-40 lg:h-full"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  loading="eager"
                  sizes={isWide(i) ? "(min-width: 1024px) 480px, 100vw" : "(min-width: 1024px) 240px, 50vw"}
                  className="-z-20 object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute inset-0 -z-10 bg-linear-to-t from-forest-deep/90 via-forest-deep/30 via-35% to-transparent to-60%" />
                <span className="absolute bottom-2.5 left-3.5 font-display text-lg text-white group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">
                  {place.name}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
