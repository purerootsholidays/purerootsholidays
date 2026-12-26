import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/lib/format";
import type { BlogPost } from "@/lib/types";

export function BlogCard({ post, headingLevel: Heading = "h3" }: { post: BlogPost; headingLevel?: "h2" | "h3" }) {
  return (
    <article className="group relative">
      <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] bg-beige">
        <Image
          src={post.image.src}
          alt={post.image.alt}
          fill
          sizes="(min-width: 1024px) 390px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
      <Heading className="mt-4 text-[1.35rem] leading-snug">
        <Link
          href={`/blog/${post.slug}`}
          className="group-hover:underline group-hover:decoration-gold group-hover:decoration-2 group-hover:underline-offset-4 after:absolute after:inset-0 after:content-['']"
        >
          {post.title}
        </Link>
      </Heading>
      <p className="mt-2 leading-snug text-ink-soft">{post.excerpt}</p>
      <p className="mt-2.5 text-sm text-ink-soft">
        <time dateTime={post.published}>{formatDate(post.published)}</time>, {post.readingMinutes} min read
      </p>
    </article>
  );
}
