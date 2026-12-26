import Image from "next/image";
import Link from "next/link";
import { getHeroImage } from "@/lib/assets";
import { ridgePath } from "@/lib/ridge";

/** Drawn backdrop, used only until the real hero photo is added (see lib/config.ts). */
function HeroBackdrop() {
  const layers = [
    { fill: "#8fa985", valley: 330, peaks: [[120, 210], [420, 90], [760, 190], [1010, 60], [1300, 170]] },
    { fill: "#4f7a5b", valley: 400, peaks: [[60, 330], [330, 230], [640, 320], [900, 210], [1180, 290]] },
    { fill: "#174b32", valley: 500, peaks: [[200, 400], [560, 440], [840, 360], [1120, 430], [1340, 370]] },
  ];
  return (
    <svg viewBox="0 0 1400 640" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className="absolute inset-0 size-full">
      <rect width="1400" height="640" fill="#c9d3bd" />
      {layers.map(({ fill, valley, peaks }) => (
        <path key={fill} fill={fill} d={ridgePath(peaks.map(([x, y]) => ({ x, y })), 1400, 640, valley, 22)} />
      ))}
    </svg>
  );
}

export function Hero() {
  const image = getHeroImage();
  return (
    <section className="relative isolate flex flex-col justify-center overflow-hidden bg-forest lg:min-h-[min(36rem,calc(100svh-8rem))]">
      <div className="absolute inset-0 -z-10">
        {image ? (
          <Image src={image.src} alt={image.alt} fill preload fetchPriority="high" sizes="100vw" className="object-cover object-[72%_60%] lg:object-[center_60%]" />
        ) : (
          <HeroBackdrop />
        )}
        {/* Keeps the white text readable on any photo. */}
        <div className="absolute inset-0 bg-linear-to-r from-forest-deep/85 via-forest-deep/70 to-forest-deep/60 lg:from-forest-deep/90 lg:via-forest-deep/55 lg:via-40% lg:to-transparent lg:to-65%" />
      </div>
      <div className="shell py-14 sm:pt-20 sm:pb-28 lg:pt-12">
        <h1 className="max-w-[17ch] text-[clamp(2.4rem,5.4vw,4.35rem)] leading-[1.06] text-white lg:[text-shadow:0_2px_24px_rgb(15_53_36/0.55)]">
          Experience the Untouched Beauty of Kashmir
        </h1>
        <p className="mt-5 max-w-[34rem] text-lg text-white sm:text-xl lg:[text-shadow:0_1px_12px_rgb(15_53_36/0.8)]">
          Explore Kashmir&apos;s breathtaking landscapes, peaceful valleys and unforgettable experiences with Pure Roots
          Holidays.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/kashmir-packages" className="btn btn-light">
            Explore Packages
          </Link>
          <Link href="/contact-us#inquiry" className="btn btn-ghost-light">
            Plan Your Journey
          </Link>
        </div>
      </div>
    </section>
  );
}
