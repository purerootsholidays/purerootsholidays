import { siteConfig } from "./config";

export function whatsappLink(message: string) {
  return `https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}

export const whatsappMessages = {
  general: () => `Hello ${siteConfig.name}, I would like to plan a trip to Kashmir.`,
  package: (title: string) =>
    `Hello ${siteConfig.name}, I am interested in the "${title}". Please share details, availability and price.`,
  destination: (name: string) =>
    `Hello ${siteConfig.name}, I would like to plan a visit to ${name}. Please help me with an itinerary and price.`,
  activity: (name: string) =>
    `Hello ${siteConfig.name}, I would like to include "${name}" in my Kashmir trip. Please share details.`,
};
