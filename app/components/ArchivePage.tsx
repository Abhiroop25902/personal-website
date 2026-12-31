import BackLink from "@/app/components/BackLink";
import ContentEntry from "@/app/components/ContentEntry";
import ContentSection from "@/app/components/ContentSection";
import TimelineReveal from "@/app/components/TimelineReveal";

export type ArchiveEntry = {
  title: string;
  href?: string;
  target?: "_blank";
  dateTime?: string;
  displayDate: string;
  description: string;
  supportingLinks?: { label: string; href: string; target?: "_blank" }[];
  supportingLinksLayout?: "columns";
};

export default function ArchivePage({
  title,
  timelineLabel,
  entries,
}: {
  title: string;
  timelineLabel: string;
  entries: readonly ArchiveEntry[];
}) {
  return (
    <main className="mx-auto min-h-svh w-full max-w-5xl flex-1 px-6 py-12 font-sans sm:px-8 sm:py-16">
      <BackLink href="/" label="Back to home" />
      <h1 className="motion-enter mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h1>
      <ContentSection title={timelineLabel} showHeading={false}>
        <TimelineReveal>
          <ol role="list" className="space-y-10 border-l border-foreground/20">
            {entries.map((entry) => (
              <li
                key={entry.href ?? entry.title}
                className="timeline-entry relative pl-7 mb-6"
              >
                <span
                  aria-hidden="true"
                  className="timeline-dot absolute -left-1.25 top-1.5 size-2.5 rounded-full bg-foreground/60"
                />
                {entry.dateTime ? (
                  <time
                    dateTime={entry.dateTime}
                    className="font-mono text-sm text-foreground/60"
                  >
                    {entry.displayDate}
                  </time>
                ) : (
                  <span className="font-mono text-sm text-foreground/60">
                    {entry.displayDate}
                  </span>
                )}
                <ContentEntry
                  as="h2"
                  className="mt-2"
                  title={entry.title}
                  href={entry.href}
                  target={entry.target}
                  description={entry.description}
                />
                {entry.supportingLinks?.length ? (
                  <ul
                    role="list"
                    aria-label={`${entry.title} supporting links`}
                    className={`mt-3 gap-y-2 text-sm ${
                      entry.supportingLinksLayout === "columns"
                        ? "grid grid-cols-1 gap-x-6 sm:grid-cols-2"
                        : "flex flex-wrap gap-x-4"
                    }`}
                  >
                    {entry.supportingLinks.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          target={link.target}
                          aria-label={`${entry.title}: ${link.label}`}
                          className={`${
                            entry.supportingLinksLayout === "columns"
                              ? "flex min-h-8"
                              : "inline-flex min-h-6"
                          } items-center rounded-sm text-foreground/65 underline decoration-foreground/25 underline-offset-4 hover:text-foreground hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground`}
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ol>
        </TimelineReveal>
      </ContentSection>
    </main>
  );
}
