import Image from "next/image";
import Link from "next/link";
import { getLogo } from "@/lib/assets";
import { siteConfig } from "@/lib/config";

/** The round logo on its own. Only the white corners outside its gold ring are hidden. */
export function LogoMark({ className, sizes, eager = false }: { className: string; sizes: string; eager?: boolean }) {
  const logo = getLogo();
  if (!logo) return null;
  return (
    <Image
      src={logo.src}
      width={logo.width}
      height={logo.height}
      alt={`${siteConfig.name} logo`}
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      className={`shrink-0 rounded-full ${className}`}
    />
  );
}

/** Logo linked to the homepage. The name sits beside it in the header, where the logo is too small to read. */
export function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <Link href="/" aria-label={`${siteConfig.name}, home`} className="inline-flex shrink-0 items-center gap-3">
      {onDark ? (
        <LogoMark className="size-36" sizes="144px" />
      ) : (
        <>
          <LogoMark eager className="size-14 lg:size-[4.25rem]" sizes="68px" />
          <span className="font-display leading-none text-forest">
            <span className="block text-[1.35rem] lg:text-[1.45rem]">Pure Roots</span>
            <span className="mt-1 block font-sans text-base leading-none font-medium text-gold-ink">Holidays</span>
          </span>
        </>
      )}
    </Link>
  );
}
