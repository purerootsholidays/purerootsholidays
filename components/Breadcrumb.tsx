import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { breadcrumbSchema, type Crumb } from "@/lib/schema";
import { JsonLd } from "./JsonLd";

/** Pass the trail without "Home". The last item is the current page. */
export function Breadcrumb({ trail, light = false }: { trail: Crumb[]; light?: boolean }) {
  const crumbs = [{ label: "Home", href: "/" }, ...trail];
  return (
    <nav aria-label="Breadcrumb" className={light ? "[text-shadow:0_1px_6px_rgb(15_53_36/0.8)]" : undefined}>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <ol className={`flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[0.95rem] ${light ? "text-white/90" : "text-ink-soft"}`}>
        {crumbs.map((crumb, i) => (
          <li key={crumb.href} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight size={14} aria-hidden="true" className="opacity-70" />}
            {i === crumbs.length - 1 ? (
              <span aria-current="page">{crumb.label}</span>
            ) : (
              <Link href={crumb.href} className="underline-offset-4 hover:underline">
                {crumb.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
