import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";
import { absoluteUrl } from "@/lib/seo";

/** Crawling opens automatically once NEXT_PUBLIC_SITE_URL holds the live https domain. */
export default function robots(): MetadataRoute.Robots {
  if (!siteConfig.isLive) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: absoluteUrl("/sitemap.xml") };
}
