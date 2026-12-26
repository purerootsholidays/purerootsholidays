import { ridgePath } from "@/lib/ridge";
import { whatsappMessages } from "@/lib/whatsapp";
import { PackageCard, type PackageCardData } from "./PackageCard";
import { WhatsAppLink } from "./WhatsAppLink";

const ridge = ridgePath([{ x: 90, y: 110 }, { x: 260, y: 40 }, { x: 430, y: 90 }, { x: 560, y: 60 }], 640, 200, 150);

/** `withCustomTrip` adds a closing tile that fills the rest of the last row. */
export function PackageGrid({ tours, withCustomTrip = false }: { tours: PackageCardData[]; withCustomTrip?: boolean }) {
  const lgSpan = ["lg:col-span-3", "lg:col-span-2", "lg:col-span-1"][tours.length % 3];
  const smSpan = tours.length % 2 === 0 ? "sm:col-span-2" : "sm:col-span-1";
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {tours.map((tour) => (
        <li key={tour.slug}>
          <PackageCard tour={tour} />
        </li>
      ))}
      {withCustomTrip && (
        <li className={`${smSpan} ${lgSpan} relative isolate flex flex-col justify-center overflow-hidden rounded-[20px] pb-28 bg-forest px-7 pt-7 text-white lg:px-10`}>
          <svg viewBox="0 0 640 200" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-24 w-full lg:h-32">
            <path d={ridge} className="fill-forest-deep" />
          </svg>
          <h3 className="max-w-[22ch] text-2xl text-white lg:text-3xl">Have a different trip in mind?</h3>
          <p className="mt-3 max-w-[48ch] text-white/90">
            Tell us your dates, who is travelling and what you enjoy. We will plan a route around you.
          </p>
          <WhatsAppLink message={whatsappMessages.general()} className="btn btn-light mt-6 self-start">
            Plan a custom trip
          </WhatsAppLink>
        </li>
      )}
    </ul>
  );
}
