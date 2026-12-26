export type Faq = { question: string; answer: string };

export type SiteImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Present when the photo is third-party and must be attributed. */
  credit?: { author: string; license: string; licenseUrl?: string; source: string };
};

export type Destination = {
  slug: string;
  name: string;
  /** Approximate altitude in metres. */
  altitude: number;
  fromSrinagar: string;
  bestMonths: string;
  heading: string;
  cardText: string;
  metaTitle: string;
  metaDescription: string;
  image: SiteImage;
  /** Optional different photo for cards. The page header keeps `image`, which should be large. */
  cardImage?: SiteImage;
  intro: string;
  overview: string[];
  seasons: { period: string; text: string }[];
  attractions: { name: string; text: string }[];
  thingsToDo: string[];
  howToReach: { mode: "air" | "rail" | "road"; text: string }[];
  tips: string[];
  faqs: Faq[];
};

export type ItineraryDay = {
  title: string;
  text: string;
  /** Destination slug where the main part of the day is spent. */
  place: string;
  overnight?: string;
};

export type TourPackage = {
  slug: string;
  title: string;
  badge?: string;
  nights: number;
  days: number;
  /** Starting price per person in INR. */
  priceFrom: number;
  /** True while the price is a sample. The website then marks it "indicative". */
  isPriceSample?: boolean;
  image: SiteImage;
  /** Extra photos for the package page. */
  photos?: SiteImage[];
  cardText: string;
  metaTitle: string;
  metaDescription: string;
  /** Destination slugs. */
  destinations: string[];
  highlights: string[];
  overview: string[];
  itinerary: ItineraryDay[];
  accommodation: string[];
  transport: string[];
  inclusions: string[];
  exclusions: string[];
  bestTime: string;
  faqs: Faq[];
};

export type Activity = {
  slug: string;
  name: string;
  where: string;
  season: string;
  cardText: string;
  text: string;
  goodToKnow: string[];
  image: SiteImage;
  /** Tighter crop for the small homepage tile, where text covers the lower half. */
  cardImage?: SiteImage;
};

export type BlogBlock =
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "list"; items: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  metaTitle: string;
  metaDescription: string;
  /** ISO date. */
  published: string;
  readingMinutes: number;
  image: SiteImage;
  body: BlogBlock[];
  relatedDestinations: string[];
};

export type Testimonial = {
  name: string;
  location: string;
  trip: string;
  quote: string;
  /** Stars out of 5, exactly as the customer gave them. */
  rating?: 1 | 2 | 3 | 4 | 5;
  avatar?: SiteImage;
  /** Up to four photos from the customer's trip. */
  photos?: SiteImage[];
  /** Placeholders are visible in development only and never in a production build. */
  isPlaceholder: boolean;
};
