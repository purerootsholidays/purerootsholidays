import Image from "next/image";
import type { ReactNode } from "react";
import type { Crumb } from "@/lib/schema";
import type { SiteImage } from "@/lib/types";
import { Breadcrumb } from "./Breadcrumb";

/**
 * Page title area. With `image` it becomes a photo hero. With `background` it keeps its
 * low height and shows the photo behind the text, with an optional object-position class.
 */
export function PageHeader({
  title,
  intro,
  trail,
  image,
  background,
  children,
}: {
  title: string;
  intro?: string;
  trail: Crumb[];
  image?: SiteImage;
  background?: { image: SiteImage; position?: string };
  children?: ReactNode;
}) {
  if (background) {
    return (
      <div className="relative isolate overflow-hidden bg-forest-deep">
        <Image
          src={background.image.src}
          alt=""
          fill
          preload
          fetchPriority="high"
          sizes="(min-width: 640px) 100vw, 640px"
          className={`-z-20 object-cover ${background.position ?? ""}`}
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-forest-deep/90 via-forest-deep/75 to-forest-deep/55 lg:via-forest-deep/75 lg:via-48% lg:to-transparent lg:to-78%" />
        <div className="shell pt-6 pb-10 lg:pb-12">
          <Breadcrumb trail={trail} light />
          <h1 className="mt-6 max-w-3xl text-[clamp(2.1rem,4.4vw,3.4rem)] text-white [text-shadow:0_2px_16px_rgb(11_45_14/0.7)]">{title}</h1>
          {intro && <p className="mt-4 max-w-[56ch] text-lg text-white">{intro}</p>}
          {children}
        </div>
      </div>
    );
  }
  if (!image) {
    return (
      <div className="border-b border-line bg-beige/45">
        <div className="shell pt-6 pb-10 lg:pb-12">
          <Breadcrumb trail={trail} />
          <h1 className="mt-6 max-w-3xl text-[clamp(2.1rem,4.4vw,3.4rem)]">{title}</h1>
          {intro && <p className="mt-4 max-w-[62ch] text-lg text-ink-soft">{intro}</p>}
          {children}
        </div>
      </div>
    );
  }
  return (
    <div className="relative isolate flex min-h-[26rem] flex-col bg-forest-deep lg:min-h-[31rem]">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-forest-deep/95 via-forest-deep/45 via-55% to-forest-deep/30" />
      <div className="shell flex flex-1 flex-col pt-6 pb-9 lg:pb-11">
        <Breadcrumb trail={trail} light />
        <div className="mt-auto pt-14">
          <h1 className="max-w-[24ch] text-[clamp(2.1rem,4.8vw,3.75rem)] text-white">{title}</h1>
          {intro && <p className="mt-4 max-w-[60ch] text-lg text-white/95">{intro}</p>}
          {children}
        </div>
      </div>
    </div>
  );
}
