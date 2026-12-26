import type { Metadata } from "next";
import { BlogCard } from "@/components/BlogCard";
import { CtaBand } from "@/components/CtaBand";
import { PageHeader } from "@/components/PageHeader";
import { posts } from "@/data/blog";
import { images } from "@/data/images";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Kashmir Travel Blog: Seasons, Places & Tips | Pure Roots",
  description:
    "Practical Kashmir travel articles from a Baramulla-based travel company: where to go, when to visit and what first-time visitors should know.",
  path: "/blog",
  image: images.blogSeasons,
});

export default function BlogPage() {
  return (
    <>
      <PageHeader
        title="Kashmir travel blog"
        intro="Practical advice on places, seasons and planning, written for people who want to use it."
        trail={[{ label: "Travel Blog", href: "/blog" }]}
      />
      <ul className="shell grid gap-x-6 gap-y-10 py-10 sm:grid-cols-2 lg:grid-cols-3 lg:py-14">
        {posts.map((post) => (
          <li key={post.slug}>
            <BlogCard post={post} headingLevel="h2" />
          </li>
        ))}
      </ul>
      <CtaBand />
    </>
  );
}
