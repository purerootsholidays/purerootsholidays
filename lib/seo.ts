import type { Metadata } from "next";
import { siteConfig } from "./config";
import type { SiteImage } from "./types";

type PageSeo = {
  title: string;
  description: string;
  path: string;
  image?: SiteImage;
  type?: "website" | "article";
  publishedTime?: string;
};

export const absoluteUrl = (path: string) => new URL(path, siteConfig.url).toString();

/** Unique title, description, canonical, Open Graph and Twitter tags for one page. */
export function buildMetadata({ title, description, path, image, type = "website", publishedTime }: PageSeo): Metadata {
  const images = image
    ? [{ url: image.src, width: image.width, height: image.height, alt: image.alt }]
    : undefined;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: siteConfig.name,
      locale: "en_IN",
      images,
      ...(type === "article" ? { type, publishedTime } : { type }),
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
