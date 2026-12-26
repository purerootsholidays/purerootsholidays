import { BedDouble, CalendarDays, Car, Check, Clock, Compass, MapPin, Mountain, Phone, X } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/Breadcrumb";
import { CtaBand } from "@/components/CtaBand";
import { FAQ } from "@/components/FAQ";
import { InquiryButton } from "@/components/InquiryButton";
import { InquirySection } from "@/components/InquirySection";
import { ItineraryTimeline } from "@/components/ItineraryTimeline";
import { JsonLd } from "@/components/JsonLd";
import { PackageGallery } from "@/components/PackageGallery";
import { PackageGrid } from "@/components/PackageGrid";
import { RouteProfile } from "@/components/RouteProfile";
import { SectionHeading } from "@/components/SectionHeading";
import { SectionNav } from "@/components/SectionNav";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { getDestination } from "@/data/destinations";
import { getPackage, packages, relatedPackages } from "@/data/packages";
import { siteConfig } from "@/lib/config";
import { formatAltitude, formatDuration, formatPrice } from "@/lib/format";
import { toCard } from "@/lib/package-card";
import { tripSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import type { ItineraryDay } from "@/lib/types";
import { whatsappMessages } from "@/lib/whatsapp";

export const dynamicParams = false;

export function generateStaticParams() {
  return packages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/kashmir-packages/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const tour = getPackage(slug);
  if (!tour) return {};
  return buildMetadata({
    title: tour.metaTitle,
    description: tour.metaDescription,
    path: `/kashmir-packages/${slug}`,
    image: tour.image,
  });
}

const sections = [
  { id: "overview", label: "Overview" },
  { id: "itinerary", label: "Itinerary" },
  { id: "stay", label: "Stay and transport" },
  { id: "included", label: "What's included" },
  { id: "inquiry", label: "Inquiry" },
];

function IconList({ items, icon: Icon, tone }: { items: string[]; icon: typeof Check; tone: string }) {
  return (
    <ul className="mt-3.5 grid gap-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 leading-snug">
          <Icon size={19} aria-hidden="true" className={`mt-0.5 shrink-0 ${tone}`} />
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Where the traveller sleeps, counted from the itinerary. */
function countNights(itinerary: ItineraryDay[]) {
  const nights = new Map<string, number>();
  for (const { overnight } of itinerary) if (overnight) nights.set(overnight, (nights.get(overnight) ?? 0) + 1);
  return [...nights];
}

export default async function PackagePage({ params }: PageProps<"/kashmir-packages/[slug]">) {
  const { slug } = await params;
  const tour = getPackage(slug);
  if (!tour) notFound();
  const message = whatsappMessages.package(tour.title);
  const places = tour.destinations.flatMap((d) => getDestination(d) ?? []);
  const highest = places.reduce((a, b) => (b.altitude > a.altitude ? b : a));
  const facts = [
    { icon: Clock, label: "Duration", value: formatDuration(tour.nights, tour.days) },
    { icon: MapPin, label: "Places", value: `${places.length} destinations` },
    { icon: Mountain, label: "Highest stop", value: `${highest.name}, ${formatAltitude(highest.altitude)}` },
    ...(tour.badge ? [{ icon: Compass, label: "Trip style", value: tour.badge }] : []),
  ];

  return (
    <>
      <JsonLd data={tripSchema(tour)} />
      <div className="shell pt-4 pb-6">
        <Breadcrumb
          trail={[
            { label: "Kashmir Packages", href: "/kashmir-packages" },
            { label: tour.title, href: `/kashmir-packages/${slug}` },
          ]}
        />
        <div className="mt-3 mb-5 flex items-end justify-between gap-10">
          <div>
            <h1 className="text-[clamp(1.9rem,3.2vw,2.6rem)]">{tour.title}</h1>
            <p className="mt-1.5 max-w-[62ch] text-lg leading-snug text-ink-soft">{tour.cardText}</p>
          </div>
          {/* On phones the price card follows directly after the facts, so it is not repeated here. */}
          <div className="hidden shrink-0 items-center gap-5 lg:flex">
            <p className="text-right leading-tight">
              <span className="text-ink-soft">From</span>{" "}
              <span className="font-display text-[1.9rem] leading-none text-forest">{formatPrice(tour.priceFrom)}</span>
              <span className="mt-1 block text-sm text-ink-soft">
                per person{siteConfig.pricing.isIndicative && ", indicative"}
              </span>
            </p>
            <InquiryButton packageTitle={tour.title} href="#inquiry" />
          </div>
        </div>
        <PackageGallery tour={tour} places={places} />
        <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-4 rounded-[16px] bg-beige/55 p-4 sm:px-6 lg:flex lg:justify-between lg:py-3.5">
          {facts.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-3">
              <Icon size={24} strokeWidth={1.6} aria-hidden="true" className="hidden shrink-0 text-forest xs:block" />
              <div className="leading-snug">
                <dt className="text-sm text-ink-soft">{label}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>

      <div>
        <SectionNav sections={sections} />
        <div className="shell grid grid-cols-1 gap-10 py-8 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-12 lg:py-12">
          <aside className="lg:order-2">
            <div className="overflow-hidden rounded-[20px] bg-white shadow-card ring-1 ring-forest/10 lg:sticky lg:top-[9.5rem]">
              <div className="bg-forest px-5 py-4 text-white">
                <h2 className="sr-only">Price and inquiry</h2>
                <p className="flex flex-wrap items-baseline gap-x-2">
                  <span className="text-white/85">From</span>
                  <span className="font-display text-[2.1rem] leading-none">{formatPrice(tour.priceFrom)}</span>
                </p>
                <p className="mt-1.5 leading-snug text-white/90">per person, twin sharing</p>
              </div>
              <div className="p-5">
                <h3 className="font-sans text-base font-semibold">Where you sleep</h3>
                <ul className="mt-2 divide-y divide-line">
                  {countNights(tour.itinerary).map(([place, nights]) => (
                    <li key={place} className="flex justify-between gap-4 py-1.5 leading-snug">
                      <span>{place}</span>
                      <span className="shrink-0 text-ink-soft">{nights === 1 ? "1 night" : `${nights} nights`}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <InquiryButton packageTitle={tour.title} href="#inquiry" className="btn btn-primary col-span-2" />
                  <WhatsAppLink message={message} className="btn btn-outline px-2">
                    WhatsApp
                  </WhatsAppLink>
                  <a href={`tel:${siteConfig.phone.e164}`} className="btn btn-outline px-2">
                    <Phone size={17} aria-hidden="true" /> Call us
                  </a>
                </div>
                {siteConfig.pricing.isIndicative && (
                  <p className="mt-3.5 text-sm leading-snug text-ink-soft">{siteConfig.pricing.indicativeNote}</p>
                )}
              </div>
            </div>
          </aside>

          <div className="grid min-w-0 grid-cols-1 gap-12 *:scroll-mt-12 lg:order-1">
            <section id="overview">
              <h2 className="text-3xl">Package overview</h2>
              <div className="mt-4 grid max-w-[68ch] gap-4">
                {tour.overview.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
              <div className="mt-6 rounded-[20px] bg-beige/55 p-5 sm:p-6">
                <h3 className="text-xl">Highlights</h3>
                <ul className="mt-3 grid gap-x-6 gap-y-3 sm:grid-cols-3">
                  {tour.highlights.map((item) => (
                    <li key={item} className="flex gap-2.5 leading-snug font-medium">
                      <Check size={20} aria-hidden="true" className="shrink-0 text-forest" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="mt-5">
                Read more about{" "}
                {places.map((place, i) => (
                  <span key={place.slug}>
                    {i > 0 && (i === places.length - 1 ? " and " : ", ")}
                    <Link href={`/destinations/${place.slug}`} className="text-link">
                      {place.name}
                    </Link>
                  </span>
                ))}
                .
              </p>
            </section>

            {tour.photos && tour.photos.length > 0 && (
              <section id="photos">
                <h2 className="mb-5 text-3xl">Photos</h2>
                {/* With an odd number, the first photo takes the full width. */}
                <ul className="grid grid-cols-2 gap-2.5 sm:gap-3">
                  {tour.photos.map((photo, i, all) => {
                    const wide = i === 0 && all.length % 2 === 1;
                    return (
                      <li
                        key={photo.src}
                        className={`relative overflow-hidden rounded-[16px] bg-beige ${wide ? "col-span-2 aspect-[2/1]" : "aspect-[4/3]"}`}
                      >
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          sizes={wide ? "(min-width: 1024px) 800px, 100vw" : "(min-width: 1024px) 400px, 50vw"}
                          className="object-cover"
                        />
                      </li>
                    );
                  })}
                </ul>
              </section>
            )}

            <section id="itinerary">
              <h2 className="mb-5 text-3xl">Day-wise itinerary</h2>
              <ItineraryTimeline itinerary={tour.itinerary} />
              <h3 className="mt-9 mb-3 text-xl">Your route by altitude</h3>
              <RouteProfile itinerary={tour.itinerary} />
            </section>

            <section id="stay">
              <h2 className="mb-5 text-3xl">Stay and transport</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { icon: BedDouble, title: "Accommodation", items: tour.accommodation },
                  { icon: Car, title: "Transportation", items: tour.transport },
                ].map(({ icon: Icon, title, items }) => (
                  <div key={title} className="rounded-[20px] bg-white p-5 ring-1 ring-forest/10 sm:p-6">
                    <h3 className="flex items-center gap-2.5 text-xl">
                      <Icon size={24} strokeWidth={1.6} aria-hidden="true" /> {title}
                    </h3>
                    <IconList items={items} icon={Check} tone="text-gold-ink" />
                  </div>
                ))}
              </div>
              <div className="mt-4 flex gap-4 rounded-[20px] bg-beige/55 p-5 sm:p-6">
                <CalendarDays size={26} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-forest" />
                <div>
                  <h3 className="text-xl">Best time for this trip</h3>
                  <p className="mt-1.5 max-w-[65ch]">{tour.bestTime}</p>
                </div>
              </div>
            </section>

            <section id="included">
              <h2 className="mb-5 text-3xl">What&apos;s included</h2>
              <div className="grid overflow-hidden rounded-[20px] bg-white ring-1 ring-forest/10 sm:grid-cols-2">
                <div className="p-5 sm:p-6">
                  <h3 className="text-xl">Inclusions</h3>
                  <IconList items={tour.inclusions} icon={Check} tone="text-forest" />
                </div>
                <div className="border-t border-line p-5 sm:border-t-0 sm:border-l sm:p-6">
                  <h3 className="text-xl">Exclusions</h3>
                  <IconList items={tour.exclusions} icon={X} tone="text-[#a4341f]" />
                </div>
              </div>
            </section>

            <InquirySection
              title="Inquire about this package"
              intro="Tell us your dates and group size. We will reply with availability and a written quote."
              defaultPackage={tour.title}
            />
          </div>
        </div>
      </div>

      <section className="bg-white py-10 lg:py-14">
        <div className="shell">
          <SectionHeading title="Related packages" link={{ href: "/kashmir-packages", label: "View all packages" }} />
          <PackageGrid tours={relatedPackages(tour).map(toCard)} />
        </div>
      </section>

      <FAQ faqs={tour.faqs} title="About this package" />
      <CtaBand
        title="Like this plan? Make it yours"
        text="Change the days, hotels or places. We will send you a revised quote."
        message={message}
      />
    </>
  );
}
