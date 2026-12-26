import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { images } from "@/data/images";
import { siteConfig } from "@/lib/config";
import { ReviewSlider } from "./ReviewSlider";
import type { Testimonial as TestimonialType } from "@/lib/types";

export function Testimonial({ items }: { items: TestimonialType[] }) {
  return (
    <div className="flex flex-col">
      <h2 className="text-[clamp(1.6rem,2.7vw,2.15rem)]">
        Traveller <span className="text-gold-ink">Reviews</span>
      </h2>
      <div className="mt-1.5 mb-5 flex flex-wrap items-baseline justify-between gap-x-6">
        <p className="text-ink-soft">{items.length > 0 ? "In our guests' own words." : "Your experience helps the next traveller."}</p>
        {items.length > 0 && (
          <a
            href={siteConfig.links.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-forest hover:underline"
          >
            Find us on Google <ArrowRight size={17} aria-hidden="true" />
          </a>
        )}
      </div>
      {items.length > 0 ? <ReviewSlider items={items} /> : <NoReviewsYet />}
    </div>
  );
}

/** Shown until data/testimonials.ts has a genuine review. */
function NoReviewsYet() {
  return (
    <div className="relative isolate flex min-h-[17rem] flex-1 flex-col justify-end overflow-hidden rounded-[22px] bg-forest-deep p-6 text-white sm:p-8">
      <Image src={images.shikaraDusk.src} alt="" fill sizes="(min-width: 1024px) 570px, 100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-forest-deep via-forest-deep/60 to-transparent" />
      <h3 className="text-2xl text-white">Travelled with us?</h3>
      <p className="mt-2 max-w-md text-white/95">Tell us how your trip went. Guest reviews will appear here.</p>
      <a href={siteConfig.links.googleMaps} target="_blank" rel="noopener noreferrer" className="btn btn-light mt-5 self-start">
        Find us on Google <ArrowRight size={18} aria-hidden="true" />
      </a>
    </div>
  );
}
