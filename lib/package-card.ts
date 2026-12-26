import type { PackageCardData } from "@/components/PackageCard";
import { destinationNames } from "@/data/destinations";
import type { TourPackage } from "./types";

export function toCard(tour: TourPackage): PackageCardData {
  const { slug, title, badge, nights, days, priceFrom, isPriceSample, image, cardText, highlights, destinations } = tour;
  return {
    slug, title, badge, nights, days, priceFrom, isPriceSample, image, cardText, highlights, destinations,
    destinationNames: destinationNames(destinations),
  };
}
