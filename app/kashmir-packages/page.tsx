import type { Metadata } from "next";
import { Suspense } from "react";
import { PackageExplorer } from "@/components/PackageExplorer";
import { PackageGrid } from "@/components/PackageGrid";
import { PageHeader } from "@/components/PageHeader";
import { destinations } from "@/data/destinations";
import { images } from "@/data/images";
import { packages } from "@/data/packages";
import { siteConfig } from "@/lib/config";
import { toCard } from "@/lib/package-card";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Kashmir Tour Packages: 5 to 7 Days | Pure Roots Holidays",
  description:
    "Browse customisable Kashmir tour packages for families, couples, winter snow and offbeat valleys. Filter by destination and duration, then inquire.",
  path: "/kashmir-packages",
  image: images.pkg6n,
});

export default function PackagesPage() {
  const cards = packages.map(toCard);
  return (
    <>
      <PageHeader
        title="Kashmir tour packages"
        intro="Private trips of five to seven days. Choose the one closest to what you want, and we will adjust it to your dates, group and budget."
        background={{ image: images.classicTour, position: "object-[70%_center] lg:object-[center_72%]" }}
        trail={[{ label: "Kashmir Packages", href: "/kashmir-packages" }]}
      />
      <section className="shell py-10 lg:py-14">
        <h2 className="sr-only">All packages</h2>
        {/* The fallback is the full list, so every package is in the static HTML. */}
        <Suspense fallback={<PackageGrid tours={cards} withCustomTrip />}>
          <PackageExplorer tours={cards} destinations={destinations.map((d) => ({ value: d.slug, label: d.name }))} />
        </Suspense>
        {siteConfig.pricing.isIndicative && (
          <p className="mt-8 text-sm text-ink-soft">{siteConfig.pricing.indicativeNote}</p>
        )}
      </section>
    </>
  );
}
