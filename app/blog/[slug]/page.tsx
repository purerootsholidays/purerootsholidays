import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogCard } from "@/components/BlogCard";
import { CtaBand } from "@/components/CtaBand";
import { DestinationCard } from "@/components/DestinationCard";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { getPost, posts } from "@/data/blog";
import { destinations } from "@/data/destinations";
import { siteConfig } from "@/lib/config";
import { formatDate } from "@/lib/format";
import { articleSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return buildMetadata({
    title: post.metaTitle,
    description: post.metaDescription,
    path: `/blog/${slug}`,
    image: post.image,
    type: "article",
    publishedTime: post.published,
  });
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const related = destinations.filter((d) => post.relatedDestinations.includes(d.slug));

  return (
    <>
      <JsonLd data={articleSchema(post)} />
      <article>
        <PageHeader
          title={post.title}
          intro={post.excerpt}
          image={post.image}
          trail={[
            { label: "Travel Blog", href: "/blog" },
            { label: post.title, href: `/blog/${slug}` },
          ]}
        >
          <p className="mt-4 text-white/90">
            {siteConfig.name}, <time dateTime={post.published}>{formatDate(post.published)}</time>. {post.readingMinutes} min
            read
          </p>
        </PageHeader>
        <div className="shell max-w-3xl py-10 text-[1.125rem] lg:py-14">
          {post.body.map((block, i) => {
            if (block.type === "h2") {
              return (
                <h2 key={i} className="mt-10 mb-3 text-2xl sm:text-3xl">
                  {block.text}
                </h2>
              );
            }
            if (block.type === "list") {
              return (
                <ul key={i} className="my-4 grid list-disc gap-2 pl-6 marker:text-gold-ink">
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              );
            }
            return (
              <p key={i} className="mb-4">
                {block.text}
              </p>
            );
          })}
        </div>
      </article>
      <section className="bg-white py-10 lg:py-14">
        <div className="shell">
          <SectionHeading title="Places in this article" link={{ href: "/destinations", label: "All destinations" }} />
          <ul className="grid grid-cols-1 gap-x-5 gap-y-9 xs:grid-cols-2 lg:grid-cols-3">
            {related.map((d) => (
              <li key={d.slug}>
                <DestinationCard destination={d} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="shell py-10 lg:py-14">
        <SectionHeading title="Read next" link={{ href: "/blog", label: "All articles" }} />
        <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2">
          {posts
            .filter((p) => p.slug !== slug)
            .slice(0, 2)
            .map((p) => (
              <li key={p.slug}>
                <BlogCard post={p} />
              </li>
            ))}
        </ul>
      </section>
      <CtaBand />
    </>
  );
}
