/**
 * Central company configuration.
 * Change contact details, links, image paths and price wording here, once.
 */

const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "") ?? "";

export const siteConfig = {
  name: "Pure Roots Holidays",
  tagline: "Discover Nature. Experience Kashmir.",
  owner: "Asmat Amin",
  description:
    "Pure Roots Holidays is a Kashmir-based travel company in Chandoosa, Baramulla, planning customised holidays to Srinagar, Gulmarg, Pahalgam, Sonmarg, Doodhpathri, Gurez and Bangus Valley.",

  /** Set NEXT_PUBLIC_SITE_URL once the domain is purchased. */
  url: configuredUrl || "http://localhost:3000",
  /** Search engines are kept out until a real domain is configured. */
  isLive: configuredUrl.startsWith("https://"),

  email: "purerootsholidays@gmail.com",
  phone: { display: "+91 88995 45124", e164: "+918899545124" },
  /** WhatsApp number in international format. */
  whatsapp: "+918899545124",

  address: {
    locality: "Chandoosa",
    district: "Baramulla",
    region: "Jammu & Kashmir",
    country: "India",
    countryCode: "IN",
    full: "Chandoosa, Baramulla, Jammu & Kashmir, India",
  },

  /** As printed on the company logo. */
  registration: { label: "Registered with JK Tourism", number: "JKEA00006504" },

  links: {
    facebook: "https://www.facebook.com/share/1CeG5ffdwt/",
    instagram: "https://www.instagram.com/purerootsholidays?jplx=MWYxaHQwdjJjZXlqMw==",
    googleMaps: "https://maps.app.goo.gl/kG3KJmBBu2jR1DvHA?g_st=aw",
    /** Area map shown on the contact page. The link above is the exact pin. */
    mapEmbed:
      "https://www.google.com/maps?q=Chandoosa,+Baramulla,+Jammu+and+Kashmir&z=13&output=embed",
  },

  /**
   * Drop files at these paths inside /public and they appear on the next build.
   * Without the hero file the site shows a drawn mountain backdrop.
   */
  images: {
    logo: "/images/logo.png",
    hero: "/images/hero/dal-lake-winter.jpg",
    heroAlt: "Couple on a snowy wooden deck watching a shikara on Dal Lake, with snow-covered mountains behind",
  },

  pricing: {
    currency: "INR",
    /** Set to false once real prices are in data/packages.ts. */
    isIndicative: true,
    indicativeNote: "Indicative price. Your final quote depends on dates, hotels and group size.",
  },

  integrations: {
    inquiryEndpoint: process.env.NEXT_PUBLIC_INQUIRY_ENDPOINT?.trim() || "/api/inquiry",
    gaId: process.env.NEXT_PUBLIC_GA_ID?.trim() || null,
    googleVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || null,
  },
} as const;

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "Kashmir Packages", href: "/kashmir-packages" },
  { label: "Destinations", href: "/destinations" },
  { label: "Activities", href: "/activities" },
  { label: "About Us", href: "/about-us" },
  { label: "Contact Us", href: "/contact-us" },
] as const;
