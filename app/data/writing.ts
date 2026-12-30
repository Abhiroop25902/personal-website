import type { MDXContent } from "mdx/types";

export type PostMetadata = {
  title: string;
  description: string;
};

type PostModule = {
  default: MDXContent;
  metadata?: unknown;
};

function readPost(path: string, post: PostModule) {
  const filename = path.slice(path.lastIndexOf("/") + 1);
  const match = /^(\d{4})_(\d{2})_(\d{2})_.+\.mdx$/.exec(filename);
  if (!match) {
    throw new Error(`${filename} must be named YYYY_MM_DD_<slug>.mdx.`);
  }

  const [, year, month, day] = match;
  const date = `${year}-${month}-${day}`;
  const calendarDate = new Date(date);
  if (
    year === "0000" ||
    Number.isNaN(calendarDate.getTime()) ||
    calendarDate.toISOString().slice(0, 10) !== date
  ) {
    throw new Error(`${filename} must start with a valid calendar date.`);
  }

  const { metadata } = post;
  if (
    !metadata ||
    typeof metadata !== "object" ||
    !("title" in metadata) ||
    !("description" in metadata) ||
    typeof metadata.title !== "string" ||
    typeof metadata.description !== "string" ||
    !metadata.title.trim() ||
    !metadata.description.trim()
  ) {
    throw new Error(`${filename} must export metadata with a title and description.`);
  }

  const slug = filename.slice(0, -4);
  return {
    default: post.default,
    slug,
    href: `/writing/${encodeURIComponent(slug)}`,
    date,
    publishedMonth: `${year}-${month}`,
    metadata: {
      title: metadata.title,
      description: metadata.description,
    } satisfies PostMetadata,
  };
}

const postModules = import.meta.glob<PostModule>("../../content/writing/*.mdx", {
  eager: true,
});

export const posts = Object.entries(postModules)
  .map(([path, post]) => readPost(path, post))
  .sort((a, b) => b.date.localeCompare(a.date));

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function formatPostMonth(month: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(month));
}
