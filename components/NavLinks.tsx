"use client";

import { ChevronRight, Compass, House, Info, Luggage, MapPinned, Phone, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNav } from "@/lib/config";

const icons: Record<string, LucideIcon> = {
  "/": House,
  "/kashmir-packages": Luggage,
  "/destinations": MapPinned,
  "/activities": Compass,
  "/about-us": Info,
  "/contact-us": Phone,
};

export function NavLinks({ variant, onNavigate }: { variant: "desktop" | "mobile"; onNavigate?: () => void }) {
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

  return (
    <ul className={variant === "desktop" ? "flex items-center gap-1 xl:gap-2" : "grid gap-1"}>
      {mainNav.map(({ label, href }) => {
        const Icon = icons[href] ?? ChevronRight;
        return (
        <li key={href}>
          <Link
            href={href}
            onClick={onNavigate}
            aria-current={isActive(href) ? "page" : undefined}
            className={
              variant === "desktop"
                ? "relative block px-2.5 py-2 text-base font-medium whitespace-nowrap text-ink transition-colors after:absolute after:inset-x-2.5 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-gold after:transition-transform hover:text-forest hover:after:scale-x-100 aria-[current=page]:text-forest aria-[current=page]:after:scale-x-100"
                : "group flex items-center gap-3.5 rounded-[14px] px-2.5 py-2 font-display text-lg text-forest transition-colors hover:bg-beige/60 aria-[current=page]:bg-beige"
            }
          >
            {variant === "mobile" && (
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-beige text-gold-ink group-aria-[current=page]:bg-forest-deep group-aria-[current=page]:text-gold-light">
                <Icon size={19} aria-hidden="true" />
              </span>
            )}
            {label}
            {variant === "mobile" && <ChevronRight size={18} aria-hidden="true" className="ml-auto text-ink-soft" />}
          </Link>
        </li>
        );
      })}
    </ul>
  );
}
