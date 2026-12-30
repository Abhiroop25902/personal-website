import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BackLink from "@/app/components/BackLink";
import { formatPostMonth, getPost, posts } from "@/app/data/writing";

// Missing post URLs can return a 404, so skip instant navigation validation here.
export const instant = false;

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/writing/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return {
    title: `${post.metadata.title} | Abhiroop Mukherjee`,
    description: post.metadata.description,
    alternates: { canonical: post.href },
  };
}

export default async function WritingPost({ params }: PageProps<"/writing/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const { default: Body, metadata, publishedMonth } = post;
  return (
    <main className="mx-auto min-h-svh w-full max-w-5xl flex-1 px-6 py-12 font-sans sm:px-8 sm:py-16">
      <BackLink href="/writing" label="Back to writings" />
      <article className="mt-6">
        <header>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{metadata.title}</h1>
          <p className="mt-3 text-sm text-foreground/65">
            <time dateTime={publishedMonth}>{formatPostMonth(publishedMonth)}</time>
          </p>
        </header>
        <div className="writing-prose mt-8 leading-7">
          <Body />
        </div>
      </article>
    </main>
  );
}
