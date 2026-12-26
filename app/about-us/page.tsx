import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { LogoMark } from "@/components/Logo";
import { PageHeader } from "@/components/PageHeader";
import { WhyChoose } from "@/components/WhyChoose";
import { images } from "@/data/images";
import { siteConfig } from "@/lib/config";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Pure Roots Holidays | Travel Company in Baramulla",
  description:
    "Meet Pure Roots Holidays, a Kashmir-based travel company in Chandoosa, Baramulla, owned by Asmat Amin and focused on customised valley holidays.",
  path: "/about-us",
  image: images.about,
});

const facts = [
  ["Company", siteConfig.name],
  ["Owner", siteConfig.owner],
  ["Office", siteConfig.address.full],
  [siteConfig.registration.label, siteConfig.registration.number],
  ["What we do", "Customised Kashmir holidays: itineraries, stays, transport and support"],
];

const principles = [
  { title: "Fewer stops, better days", text: "Hill roads are slow. We would rather you enjoyed three places properly than saw six through a car window." },
  { title: "Clear about what is included", text: "Local taxis, gondola tickets and pony rides are often extra in Kashmir. We say so in writing before you book." },
  { title: "Honest about the season", text: "If a pass is likely to be closed, or snow is unlikely, we will tell you, even when it means changing the plan." },
  { title: "Care for the places we visit", text: "We ask guests to carry litter back, respect local customs and support local families, drivers and guides." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="Rooted in Baramulla, at home across the valley"
        intro="Pure Roots Holidays plans customised Kashmir trips from Chandoosa, a village in the Baramulla district of Jammu & Kashmir."
        trail={[{ label: "About Us", href: "/about-us" }]}
      />
      <section className="shell grid items-center gap-9 py-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:py-14">
        <div>
          <h2 className="text-[clamp(1.6rem,2.7vw,2.15rem)]">Who we are</h2>
          <div className="mt-5 grid gap-4 text-lg text-ink-soft">
            <p>
              We are a Kashmir-based travel company owned by Asmat Amin. Our home district stretches from the banks of the
              Jhelum up to the meadow at Gulmarg, and the northern valleys of Gurez and Bangus are within reach by road.
            </p>
            <p>
              We plan holidays for families, couples and groups. Some want the well-known route of Srinagar, Gulmarg and
              Pahalgam. Others want a log village with no phone signal. Both start the same way, with a conversation about
              what you would enjoy.
            </p>
          </div>
          <dl className="mt-7 border-t border-line">
            {facts.map(([label, value]) => (
              <div key={label} className="grid gap-x-6 border-b border-line py-3 sm:grid-cols-[9rem_1fr]">
                <dt className="text-ink-soft">{label}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] lg:aspect-[5/6] lg:max-h-[38rem] lg:w-full">
          <Image src={images.about.src} alt={images.about.alt} fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
          <LogoMark className="absolute bottom-4 left-4 size-32 shadow-card sm:size-44" sizes="176px" />
        </div>
      </section>
      <section className="bg-white py-10 lg:py-14">
        <div className="shell">
          <h2 className="mb-9 text-[clamp(1.6rem,2.7vw,2.15rem)]">How we like to work</h2>
          <ul className="grid gap-x-14 gap-y-8 sm:grid-cols-2">
            {principles.map(({ title, text }) => (
              <li key={title}>
                <h3 className="text-xl">{title}</h3>
                <p className="mt-2 max-w-[52ch] text-ink-soft">{text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-9">
            See the trips we plan on the{" "}
            <Link href="/kashmir-packages" className="text-link">
              Kashmir packages
            </Link>{" "}
            page, or{" "}
            <Link href="/contact-us" className="text-link">
              get in touch
            </Link>
            .
          </p>
        </div>
      </section>
      <WhyChoose />
      <div className="pt-10 lg:pt-14">
        <CtaBand />
      </div>
    </>
  );
}
