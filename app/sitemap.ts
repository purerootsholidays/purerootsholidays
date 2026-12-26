import type { MetadataRoute } from "next";
import { posts } from "@/data/blog";
import { destinations } from "@/data/destinations";
import { packages } from "@/data/packages";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const image = (src: string) => [absoluteUrl(src)];
  return [
    ...["/", "/kashmir-packages", "/destinations", "/activities", "/about-us", "/contact-us", "/blog", "/privacy-policy", "/terms-and-conditions", "/image-credits"].map(
      (path) => ({ url: absoluteUrl(path) }),
    ),
    ...packages.map((p) => ({ url: absoluteUrl(`/kashmir-packages/${p.slug}`), images: image(p.image.src) })),
    ...destinations.map((d) => ({ url: absoluteUrl(`/destinations/${d.slug}`), images: image(d.image.src) })),
    ...posts.map((p) => ({ url: absoluteUrl(`/blog/${p.slug}`), lastModified: p.published, images: image(p.image.src) })),
  ];
}
