import { Bus, Check, Plane, TrainFront } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { FAQ } from "@/components/FAQ";
import { InquirySection } from "@/components/InquirySection";
import { JsonLd } from "@/components/JsonLd";
import { PackageGrid } from "@/components/PackageGrid";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { destinations, getDestination } from "@/data/destinations";
import { packagesForDestination } from "@/data/packages";
import { formatAltitude } from "@/lib/format";
import { toCard } from "@/lib/package-card";
import { destinationSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { whatsappMessages } from "@/lib/whatsapp";

export const dynamicParams = false;

export function generateStaticParams() {
  return destinations.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/destinations/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const destination = getDestination(slug);
  if (!destination) return {};
  return buildMetadata({
    title: destination.metaTitle,
    description: destination.metaDescription,
    path: `/destinations/${slug}`,
    image: destination.image,
  });
}

const modes = {
  air: { icon: Plane, label: "By air" },
  rail: { icon: TrainFront, label: "By train" },
  road: { icon: Bus, label: "By road" },
};

export default async function DestinationPage({ params }: PageProps<"/destinations/[slug]">) {
  const { slug } = await params;
  const d = getDestination(slug);
  if (!d) notFound();
  const tours = packagesForDestination(slug);
  const facts = [
    ["Altitude", `Around ${formatAltitude(d.altitude)}`],
    ["From Srinagar", d.fromSrinagar],
    ["Best months", d.bestMonths],
  ];

  return (
    <>
      <JsonLd data={destinationSchema(d)} />
      <PageHeader
        title={d.heading}
        intro={d.intro}
        image={d.image}
        trail={[
          { label: "Destinations", href: "/destinations" },
          { label: d.name, href: `/destinations/${slug}` },
        ]}
      />

      <div className="shell grid grid-cols-1 gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-14 lg:py-14">
        <div className="grid gap-12">
          <section>
            <h2 className="text-3xl">About {d.name}</h2>
            <div className="mt-4 grid max-w-[68ch] gap-4">
              {d.overview.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-3xl">Best time to visit {d.name}</h2>
            <dl className="mt-5 border-t border-line">
              {d.seasons.map(({ period, text }) => (
                <div key={period} className="grid gap-x-6 gap-y-1 border-b border-line py-3.5 sm:grid-cols-[13rem_1fr]">
                  <dt className="font-semibold text-forest">{period}</dt>
                  <dd className="text-ink-soft">{text}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section>
            <h2 className="text-3xl">Popular attractions</h2>
            <ul className="mt-5 grid gap-x-10 gap-y-6 sm:grid-cols-2">
              {d.attractions.map(({ name, text }) => (
                <li key={name}>
                  <h3 className="text-xl">{name}</h3>
                  <p className="mt-1.5 leading-snug text-ink-soft">{text}</p>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-3xl">Things to do</h2>
            <ul className="mt-5 grid gap-3">
              {d.thingsToDo.map((item) => (
                <li key={item} className="flex gap-3 leading-snug">
                  <Check size={20} aria-hidden="true" className="shrink-0 text-gold-ink" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-3xl">How to reach {d.name}</h2>
            <ul className="mt-5 grid gap-6 sm:grid-cols-3">
              {d.howToReach.map(({ mode, text }) => {
                const { icon: Icon, label } = modes[mode];
                return (
                  <li key={mode}>
                    <Icon size={26} strokeWidth={1.5} aria-hidden="true" className="text-forest" />
                    <h3 className="mt-2 font-sans text-lg font-semibold">{label}</h3>
                    <p className="mt-1 leading-snug text-ink-soft">{text}</p>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="rounded-[20px] bg-beige/60 p-6 sm:p-8">
            <h2 className="text-2xl">Travel tips from our team</h2>
            <ul className="mt-4 grid list-disc gap-2.5 pl-5 leading-snug marker:text-gold-ink">
              {d.tips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="lg:row-auto">
          <div className="rounded-[20px] bg-white p-6 shadow-card ring-1 ring-forest/8 lg:sticky lg:top-28">
            <h2 className="text-2xl">Plan a visit to {d.name}</h2>
            <dl className="mt-4 grid gap-3">
              {facts.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-sm text-ink-soft">{label}</dt>
                  <dd className="leading-snug font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 grid gap-2.5">
              <WhatsAppLink message={whatsappMessages.destination(d.name)}>Ask about {d.name}</WhatsAppLink>
              <a href="#inquiry" className="btn btn-outline">
                Send an inquiry
              </a>
            </div>
          </div>
        </aside>
      </div>

      <section className="bg-white py-10 lg:py-14">
        <div className="shell">
          <SectionHeading
            title={`Tour packages that include ${d.name}`}
            link={{ href: `/kashmir-packages?destination=${slug}`, label: `See ${tours.length === 1 ? "it" : "them"} in the full list` }}
          />
          <PackageGrid tours={tours.slice(0, 3).map(toCard)} withCustomTrip={tours.length < 3} />
        </div>
      </section>

      <div className="shell max-w-4xl pt-10 lg:pt-14">
        <InquirySection
          title={`Send an inquiry about ${d.name}`}
          intro="Share your dates and group size, and we will reply with ideas and a price."
          defaultDestination={d.name}
        />
      </div>

      <FAQ faqs={d.faqs} title={`${d.name}: common questions`} />
      <CtaBand
        title={`Let's plan your days in ${d.name}`}
        text="Tell us when you are travelling and we will suggest how long to stay."
        message={whatsappMessages.destination(d.name)}
      />
    </>
  );
}
