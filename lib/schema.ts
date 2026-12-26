import { siteConfig } from "./config";
import { absoluteUrl } from "./seo";
import type { BlogPost, Destination, Faq, TourPackage } from "./types";

const organizationId = () => `${siteConfig.url}/#organization`;

/** Only verified company facts belong here: no ratings, registrations or awards. */
export function organizationSchema(logo?: string) {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "TravelAgency"],
    "@id": organizationId(),
    name: siteConfig.name,
    slogan: siteConfig.tagline,
    description: siteConfig.description,
    url: siteConfig.url,
    email: siteConfig.email,
    telephone: siteConfig.phone.e164,
    ...(logo ? { logo: absoluteUrl(logo) } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.locality,
      addressLocality: siteConfig.address.district,
      addressRegion: siteConfig.address.region,
      addressCountry: siteConfig.address.countryCode,
    },
    hasMap: siteConfig.links.googleMaps,
    areaServed: { "@type": "Place", name: "Kashmir" },
    sameAs: [siteConfig.links.facebook, siteConfig.links.instagram],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "reservations",
      telephone: siteConfig.phone.e164,
      email: siteConfig.email,
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    publisher: { "@id": organizationId() },
  };
}

export type Crumb = { label: string; href: string };

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
      item: absoluteUrl(crumb.href),
    })),
  };
}

export function destinationSchema(destination: Destination) {
  return {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: destination.name,
    description: destination.metaDescription,
    url: absoluteUrl(`/destinations/${destination.slug}`),
    image: absoluteUrl(destination.image.src),
    containedInPlace: { "@type": "AdministrativeArea", name: "Jammu & Kashmir, India" },
    includesAttraction: destination.attractions.map(({ name, text }) => ({
      "@type": "TouristAttraction",
      name,
      description: text,
    })),
  };
}

/** Prices are left out, as they are starting prices and not fixed offers. */
export function tripSchema(tour: TourPackage) {
  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: tour.title,
    description: tour.metaDescription,
    url: absoluteUrl(`/kashmir-packages/${tour.slug}`),
    image: absoluteUrl(tour.image.src),
    provider: { "@id": organizationId() },
    itinerary: {
      "@type": "ItemList",
      numberOfItems: tour.itinerary.length,
      itemListElement: tour.itinerary.map((day, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: day.title,
      })),
    },
  };
}

export function articleSchema(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription,
    image: absoluteUrl(post.image.src),
    datePublished: post.published,
    dateModified: post.published,
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
    author: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    publisher: { "@id": organizationId() },
  };
}

/** Must match the questions and answers visible on the same page. */
export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}
