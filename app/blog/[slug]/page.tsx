import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPosts, getPost } from "@/lib/posts";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  try {
    const post = getPost(params.slug);
    return { title: post.title, description: post.description };
  } catch {
    return {};
  }
}

export default function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  let post;
  try {
    post = getPost(params.slug);
  } catch {
    notFound();
  }

  return (
    <article className="container py-20">
      <header className="mb-10">
        <p className="text-xs uppercase tracking-wide text-muted">
          {post.date}
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          {post.title}
        </h1>
      </header>
      <div className="prose-custom max-w-2xl space-y-4 leading-relaxed">
        <MDXRemote source={post.content} />
      </div>
    </article>
  );
}
