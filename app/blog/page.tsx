import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on building and shipping AI features that move metrics.",
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <section className="container py-20">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Blog</h1>
      <p className="mt-2 max-w-2xl text-muted">
        Field notes on shipping AI assistants and automations for real teams.
      </p>

      <div className="mt-12 divide-y divide-[hsl(var(--border))]">
        {posts.length === 0 ? (
          <p className="text-muted">No posts yet — check back soon.</p>
        ) : (
          posts.map((post) => (
            <article key={post.slug} className="py-6">
              <Link href={`/blog/${post.slug}`} className="group block">
                <h2 className="text-xl font-semibold group-hover:text-accent">
                  {post.title}
                </h2>
                <p className="mt-1 text-sm text-muted">{post.description}</p>
                <p className="mt-2 text-xs uppercase tracking-wide text-muted">
                  {post.date}
                </p>
              </Link>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
