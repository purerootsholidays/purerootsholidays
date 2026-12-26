import { ArrowRight, Compass, Luggage, MapPinned } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BlogCard } from "@/components/BlogCard";
import { CtaBand } from "@/components/CtaBand";
import { DestinationSlide } from "@/components/DestinationSlide";
import { Experiences } from "@/components/Experiences";
import { FaqList } from "@/components/FAQ";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { JsonLd } from "@/components/JsonLd";
import { LogoMark } from "@/components/Logo";
import { PackageGrid } from "@/components/PackageGrid";
import { SectionHeading } from "@/components/SectionHeading";
import { Slider } from "@/components/Slider";
import { Testimonial } from "@/components/Testimonial";
import { TripFinder } from "@/components/TripFinder";
import { WhyChoose } from "@/components/WhyChoose";
import { activities } from "@/data/activities";
import { posts } from "@/data/blog";
import { destinations } from "@/data/destinations";
import { homeFaqs } from "@/data/faqs";
import { images } from "@/data/images";
import { packages } from "@/data/packages";
import { testimonials } from "@/data/testimonials";
import { siteConfig } from "@/lib/config";
import { toCard } from "@/lib/package-card";
import { websiteSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Pure Roots Holidays | Customised Kashmir Tour Packages",
  description:
    "Plan a Kashmir holiday with a local travel company in Baramulla. Customised tours to Srinagar, Gulmarg, Pahalgam, Sonmarg, Gurez and Bangus Valley.",
  path: "/",
  image: images.srinagar,
});

const stats = [
  { icon: MapPinned, value: destinations.length, label: "Destinations" },
  { icon: Luggage, value: packages.length, label: "Tour Packages" },
  { icon: Compass, value: activities.length, label: "Activities" },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={websiteSchema()} />
      <Hero />
      {/* On phones the inquiry popup opens by itself instead (see InquiryDialog). */}
      <div className="shell relative z-10 -mt-12 max-sm:hidden">
        <TripFinder />
      </div>

      <section className="py-9 sm:py-10 lg:py-14">
        <div className="shell grid grid-cols-1 items-center gap-4 sm:gap-6 lg:grid-cols-[23.5rem_minmax(0,1fr)] lg:gap-12">
          <div>
            <h2>
              <span className="block text-lg sm:text-xl">Explore the beautiful</span>{" "}
              <span className="block text-[clamp(1.4rem,6.9vw,1.9rem)] sm:mt-1 sm:text-[clamp(1.9rem,3.2vw,2.6rem)]">
                Destinations of <span className="text-gold-ink">Kashmir</span>
              </span>
            </h2>
            <p className="mt-3 text-ink-soft max-sm:hidden">
              From the lakes of Srinagar to the grasslands of Bangus, each valley has its own season and pace.
            </p>
            <ul className="mt-5 flex divide-x divide-line max-sm:hidden">
              {stats.map(({ icon: Icon, value, label }) => (
                <li key={label} className="flex gap-2 px-2.5 first:pl-0 last:pr-0 sm:px-3.5">
                  <Icon size={21} strokeWidth={1.8} aria-hidden="true" className="mt-0.5 hidden shrink-0 text-gold-ink xs:block" />
                  <span className="leading-tight">
                    <span className="block text-lg leading-tight font-bold text-forest">{value}</span>{" "}
                    <span className="text-sm text-ink-soft">{label}</span>
                  </span>
                </li>
              ))}
            </ul>
            <Link href="/destinations" className="btn btn-primary mt-6 max-lg:hidden">
              View All Destinations
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <Slider
            label="Kashmir destinations"
            action={
              <Link href="/destinations" className="btn btn-primary lg:hidden">
                View All <span className="sr-only">Destinations</span>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            }
          >
            {destinations.map((destination) => (
              <li key={destination.slug}>
                <DestinationSlide destination={destination} />
              </li>
            ))}
          </Slider>
        </div>
      </section>

      <section className="bg-white py-10 lg:py-14">
        <div className="shell">
          <SectionHeading
            title="Explore Our Kashmir Tour Packages"
            link={{ href: "/kashmir-packages", label: "View all packages" }}
          >
            Thoughtfully planned holidays for unforgettable Kashmir experiences.
          </SectionHeading>
          <PackageGrid tours={packages.slice(0, 6).map(toCard)} />
        </div>
      </section>

      <WhyChoose />
      <Experiences />

      <section className="bg-white py-10 lg:py-14">
        <div className="shell grid items-center gap-9 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div className="relative pr-10 pb-10 sm:pr-16 sm:pb-12">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[22px]">
              <Image
                src={images.meadowHotel.src}
                alt={images.meadowHotel.alt}
                fill
                sizes="(min-width: 1024px) 560px, 90vw"
                className="object-cover"
              />
            </div>
            <div className="absolute right-0 bottom-0 aspect-[4/3] w-[46%] overflow-hidden rounded-[18px] ring-8 ring-white">
              <Image
                src={images.houseboat.src}
                alt={images.houseboat.alt}
                fill
                sizes="(min-width: 1024px) 290px, 45vw"
                className="object-cover"
              />
            </div>
          </div>
          <div>
            <h2 className="text-[clamp(1.6rem,2.7vw,2.15rem)]">A travel company with its roots in Baramulla</h2>
            <div className="mt-4 grid gap-3 text-ink-soft">
              <p>
                Pure Roots Holidays is based in Chandoosa, a village in Baramulla district. Gulmarg is in our home
                district, and the roads to Gurez and Bangus begin close by.
              </p>
              <p>
                Owner Asmat Amin leads the company. Our approach to a holiday is simple: sensible drives, honest advice about
                the season and time to enjoy each place.
              </p>
            </div>
            <div className="mt-5 flex items-center gap-4 leading-snug">
              <LogoMark className="size-20" sizes="80px" />
              <div>
                <p className="font-display text-xl text-forest">{siteConfig.owner}</p>
                <p className="text-ink-soft">Owner, {siteConfig.name}</p>
              </div>
            </div>
            <Link href="/about-us" className="btn btn-primary mt-5">
              More about us
            </Link>
          </div>
        </div>
      </section>

      <HowItWorks />

      <section className="py-10 lg:py-14">
        <div className="shell">
          <SectionHeading title="From the travel blog" link={{ href: "/blog", label: "Read all articles" }}>
            Practical advice for planning your days in the valley.
          </SectionHeading>
          <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {posts.slice(0, 3).map((post) => (
              <li key={post.slug}>
                <BlogCard post={post} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-beige/60 py-10 lg:py-14">
        <div className="shell grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
          <Testimonial items={testimonials} />
          <div>
            <h2 className="text-[clamp(1.6rem,2.7vw,2.15rem)]">
              Frequently Asked <span className="text-gold-ink">Questions</span>
            </h2>
            <p className="mt-1.5 mb-5 text-ink-soft">Quick answers for planning your Kashmir trip.</p>
            <FaqList faqs={homeFaqs} firstOpen />
          </div>
        </div>
      </section>
      <div className="pt-6 lg:pt-10">
        <CtaBand />
      </div>
    </>
  );
}
