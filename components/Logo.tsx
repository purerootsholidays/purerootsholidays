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
    <Link href="/" aria-label={`${siteConfig.name}, home`} className="inline-flex shrink-0 items-center gap-2.5 sm:gap-3">
      {onDark ? (
        <LogoMark className="size-36" sizes="144px" />
      ) : (
        <>
          <LogoMark eager className="size-14 lg:size-[4.25rem]" sizes="68px" />
          {/* One line, except on small laptops, where the menu needs the room. */}
          <span className="font-display text-[clamp(1rem,4.7vw,1.4rem)] leading-tight whitespace-nowrap text-forest">
            Pure Roots <span className="lg:max-xl:block">Holidays</span>
          </span>
        </>
      )}
    </Link>
  );
}
