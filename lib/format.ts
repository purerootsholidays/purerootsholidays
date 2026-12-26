import { siteConfig } from "./config";

export const formatPrice = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: siteConfig.pricing.currency,
    maximumFractionDigits: 0,
  }).format(amount);

export const formatDuration = (nights: number, days: number) => `${nights} nights, ${days} days`;

export const formatAltitude = (metres: number) => `${metres.toLocaleString("en-IN")}\u00a0m`;

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(iso),
  );

export const formatList = (items: string[]) =>
  new Intl.ListFormat("en-GB", { style: "long", type: "conjunction" }).format(items);
