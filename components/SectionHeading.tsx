import Link from "next/link";
import type { ReactNode } from "react";

export function SectionHeading({
  title,
  children,
  link,
}: {
  title: string;
  children?: ReactNode;
  link?: { href: string; label: string };
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-x-10 gap-y-3 lg:mb-7">
      <div>
        <h2 className="text-[clamp(1.6rem,2.7vw,2.15rem)]">{title}</h2>
        {children && <p className="mt-2 text-ink-soft">{children}</p>}
      </div>
      {link && (
        <Link href={link.href} className="text-link">
          {link.label}
        </Link>
      )}
    </div>
  );
}
