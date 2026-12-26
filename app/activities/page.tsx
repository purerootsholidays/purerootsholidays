import { CalendarDays, Check, MapPin } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/CtaBand";
import { PageHeader } from "@/components/PageHeader";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { activities } from "@/data/activities";
import { images } from "@/data/images";
import { buildMetadata } from "@/lib/seo";
import { whatsappMessages } from "@/lib/whatsapp";

export const metadata: Metadata = buildMetadata({
  title: "Things to Do in Kashmir: Shikara, Gondola, Snow & More",
  description:
    "Six Kashmir activities explained: shikara rides, houseboat stays, the Gulmarg gondola, snow sports, pony rides and sightseeing, with season and tips.",
  path: "/activities",
  image: images.shikaraDusk,
});

export default function ActivitiesPage() {
  return (
    <>
      <PageHeader
        title="Things to do in Kashmir"
        intro="Six experiences you can add to any trip, with where to find them, when to go and what to know first."
        trail={[{ label: "Activities", href: "/activities" }]}
      >
        <ul className="mt-6 flex flex-wrap gap-2.5">
          {activities.map(({ slug, name }) => (
            <li key={slug}>
              <a href={`#${slug}`} className="btn btn-outline bg-white">
                {name}
              </a>
            </li>
          ))}
        </ul>
      </PageHeader>
      <div className="shell grid gap-14 py-10 lg:gap-14 lg:py-14">
        {activities.map((activity, i) => (
          <section key={activity.slug} id={activity.slug} className="grid items-center gap-7 lg:grid-cols-2 lg:gap-14">
            <div className={`relative aspect-[4/3] overflow-hidden rounded-[20px] bg-beige ${i % 2 ? "lg:order-2" : ""}`}>
              <Image
                src={activity.image.src}
                alt={activity.image.alt}
                fill
                sizes="(min-width: 1024px) 570px, 100vw"
                preload={i === 0}
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="text-[clamp(1.6rem,2.7vw,2.15rem)]">{activity.name}</h2>
              <ul className="mt-4 grid gap-1.5 font-medium">
                <li className="flex gap-2.5">
                  <MapPin size={19} aria-hidden="true" className="mt-1 shrink-0 text-gold-ink" /> {activity.where}
                </li>
                <li className="flex gap-2.5">
                  <CalendarDays size={19} aria-hidden="true" className="mt-1 shrink-0 text-gold-ink" /> {activity.season}
                </li>
              </ul>
              <p className="mt-4 text-ink-soft">{activity.text}</p>
              <h3 className="mt-5 font-sans text-lg font-semibold">Good to know</h3>
              <ul className="mt-2 grid gap-2">
                {activity.goodToKnow.map((item) => (
                  <li key={item} className="flex gap-2.5 leading-snug">
                    <Check size={19} aria-hidden="true" className="mt-0.5 shrink-0 text-gold-ink" /> {item}
                  </li>
                ))}
              </ul>
              <WhatsAppLink
                message={whatsappMessages.activity(activity.name)}
                className="btn btn-primary mt-6"
                label={`Ask about ${activity.name} on WhatsApp`}
              >
                Add this to my trip
              </WhatsAppLink>
            </div>
          </section>
        ))}
      </div>
      <CtaBand title="Build your trip around what you enjoy" text="Pick two or three activities and we will plan the route." />
    </>
  );
}
