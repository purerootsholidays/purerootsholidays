import Image from "next/image";
import Link from "next/link";
import { activities } from "@/data/activities";
import { SectionHeading } from "./SectionHeading";

/** Two wide tiles and four regular ones, so the grid closes neatly at every size. */
const wide = new Set(["shikara-ride", "nature-sightseeing"]);

export function Experiences() {
  return (
    <section className="py-10 lg:py-14">
      <div className="shell">
        <SectionHeading title="Kashmir experiences to add to your trip" link={{ href: "/activities", label: "See all activities" }}>
          On the water, above the treeline or out on a meadow.
        </SectionHeading>
        <ul className="grid auto-rows-[13rem] grid-cols-1 gap-4 xs:grid-cols-2 lg:auto-rows-[13.5rem] lg:grid-cols-4">
          {activities.map(({ slug, name, cardText, image, cardImage = image }) => (
            <li key={slug} className={wide.has(slug) ? "xs:col-span-2" : ""}>
              <Link href={`/activities#${slug}`} className="group relative block h-full overflow-hidden rounded-[20px] bg-beige">
                <Image
                  src={cardImage.src}
                  alt={cardImage.alt}
                  fill
                  sizes={wide.has(slug) ? "(min-width: 1024px) 590px, 100vw" : "(min-width: 1024px) 290px, (min-width: 352px) 50vw, 100vw"}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-linear-to-t from-forest-deep/95 via-forest-deep/60 via-35% to-transparent to-70%" />
                <span className="absolute inset-x-4 bottom-4 text-white sm:inset-x-5">
                  <span className="block font-display text-xl leading-tight">{name}</span>
                  {/* Narrow phone tiles show the name only, so the photo stays visible. */}
                  <span className={`mt-1 text-[0.95rem] leading-snug text-white/95 sm:block ${wide.has(slug) ? "block" : "hidden"}`}>
                    {cardText}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
