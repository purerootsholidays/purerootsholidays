import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { images } from "@/data/images";
import { buildMetadata } from "@/lib/seo";
import type { SiteImage } from "@/lib/types";

export const metadata: Metadata = buildMetadata({
  title: "Image Credits | Pure Roots Holidays",
  description: "Photographers and licences for the Kashmir photographs used on the Pure Roots Holidays website.",
  path: "/image-credits",
});

export default function ImageCreditsPage() {
  const credited = (Object.values(images) as SiteImage[]).filter((image) => image.credit);
  return (
    <>
      <PageHeader
        title="Image credits"
        intro="These photographs come from Wikimedia Commons. We thank the photographers. Images have been resized and may be cropped or shaded on the page."
        trail={[{ label: "Image credits", href: "/image-credits" }]}
      />
      <ul className="shell grid gap-x-10 py-10 md:grid-cols-2 lg:py-14">
        {credited.map(({ src, alt, credit }) => (
          <li key={src} className="flex gap-4 border-b border-line py-4">
            <Image src={src} alt="" width={96} height={72} sizes="96px" className="h-[72px] w-24 shrink-0 rounded-[10px] object-cover" />
            <div className="min-w-0 leading-snug">
              <p className="font-semibold">{alt}</p>
              <p className="mt-1 text-[0.95rem] break-words text-ink-soft">
                By {credit?.author}.{" "}
                {credit?.licenseUrl ? (
                  <a href={credit.licenseUrl} className="text-link" target="_blank" rel="noopener noreferrer license">
                    {credit.license}
                  </a>
                ) : (
                  credit?.license
                )}
                .{" "}
                <a href={credit?.source} className="text-link" target="_blank" rel="noopener noreferrer">
                  Original
                </a>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
