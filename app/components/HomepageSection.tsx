import Link from "next/link";
import type { ComponentProps } from "react";
import ContentEntry from "@/app/components/ContentEntry";
import ContentSection from "@/app/components/ContentSection";

type HomepageEntry = Pick<
  ComponentProps<typeof ContentEntry>,
  "title" | "href" | "description" | "target"
>;

type HomepageSectionProps = {
  title: string;
  headingId: string;
  entries: HomepageEntry[];
  archiveLink?: { href: string; label: string };
};

export default function HomepageSection({
  title,
  headingId,
  entries,
  archiveLink,
}: HomepageSectionProps) {
  return (
    <ContentSection title={title} headingId={headingId}>
      {entries.length > 0 && (
        <ul role="list" className="space-y-6">
          {entries.map(({ title, href, description, target }, index) => (
            <li
              key={href ?? title}
              className="motion-enter"
              style={{ animationDelay: `${120 + index * 60}ms` }}
            >
              <ContentEntry title={title} href={href} description={description} target={target} />
            </li>
          ))}
        </ul>
      )}
      {archiveLink && (
        <Link
          href={archiveLink.href}
          className="archive-link mt-0 inline-flex min-h-11 items-center gap-1 rounded-sm text-sm text-foreground/65 underline decoration-foreground/25 underline-offset-4 hover:text-foreground hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
        >
          {archiveLink.label}
          <span aria-hidden="true" className="archive-link-arrow inline-block">
            →
          </span>
        </Link>
      )}
    </ContentSection>
  );
}
