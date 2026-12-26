import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { DestinationCard } from "@/components/DestinationCard";
import { PageHeader } from "@/components/PageHeader";
import { destinations } from "@/data/destinations";
import { images } from "@/data/images";
import { formatAltitude } from "@/lib/format";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Kashmir Destinations: 7 Places to Visit | Pure Roots Holidays",
  description:
    "Compare seven Kashmir destinations by altitude, distance from Srinagar and best months, then open a full guide to each valley, lake and meadow.",
  path: "/destinations",
  image: images.pahalgam,
});

export default function DestinationsPage() {
  return (
    <>
      <PageHeader
        title="Kashmir destinations"
        intro="Seven places, from a lakeside city to high grassland near the edge of the valley. Compare them here, then open a guide for the detail."
        trail={[{ label: "Destinations", href: "/destinations" }]}
      />
      <section className="shell py-10 lg:py-14">
        <h2 className="sr-only">Destination guides</h2>
        <ul className="grid grid-cols-1 gap-x-5 gap-y-9 xs:grid-cols-2 lg:grid-cols-4">
          {destinations.map((destination) => (
            <li key={destination.slug}>
              <DestinationCard destination={destination} />
            </li>
          ))}
        </ul>
      </section>
      <section className="shell pb-10 lg:pb-14">
        <h2 className="mb-6 text-[clamp(1.6rem,2.7vw,2.15rem)]">Compare at a glance</h2>
        <div className="overflow-x-auto rounded-[20px] bg-white ring-1 ring-forest/8" tabIndex={0} role="group" aria-label="Destination comparison table">
          <table className="w-full min-w-[44rem] text-left">
            <thead className="bg-beige/60 text-forest">
              <tr>
                {["Destination", "Altitude", "From Srinagar", "Best months"].map((label) => (
                  <th key={label} scope="col" className="px-5 py-3.5 font-semibold">
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {destinations.map((d) => (
                <tr key={d.slug}>
                  <th scope="row" className="px-5 py-3.5 font-semibold">
                    <Link href={`/destinations/${d.slug}`} className="text-link">
                      {d.name}
                    </Link>
                  </th>
                  <td className="px-5 py-3.5 tabular-nums">{formatAltitude(d.altitude)}</td>
                  <td className="px-5 py-3.5">{d.fromSrinagar}</td>
                  <td className="px-5 py-3.5">{d.bestMonths}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-ink-soft">
          Altitudes, distances and driving times are approximate and change with route, weather and traffic.
        </p>
      </section>
      <CtaBand title="Tell us which places caught your eye" text="We will fit them into a route that works for your dates." />
    </>
  );
}
