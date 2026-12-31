import Link from "next/link";
import type { HTMLAttributeAnchorTarget, ReactNode } from "react";

type ContentEntryProps = {
  title: string;
  href?: string;
  target?: HTMLAttributeAnchorTarget;
  description: ReactNode;
  as?: "h2" | "h3";
  className?: string;
};

export default function ContentEntry({
  title,
  href,
  target,
  description,
  as: Heading = "h3",
  className,
}: ContentEntryProps) {
  const TitleLink = href?.startsWith("/") && !href.startsWith("//") ? Link : "a";

  return (
    <div className={className}>
      <Heading className="text-xl font-medium tracking-tight">
        {href ? (
          <TitleLink
            href={href}
            target={target}
            className="rounded-sm underline decoration-foreground/25 underline-offset-4 hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
          >
            {title}
          </TitleLink>
        ) : (
          title
        )}
      </Heading>
      <p className="mt-2 text-sm leading-6 text-foreground/65">{description}</p>
    </div>
  );
}
