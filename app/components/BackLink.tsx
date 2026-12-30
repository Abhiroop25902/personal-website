import Link from "next/link";

export default function BackLink({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
  return (
    <Link
      href={href}
      className="back-link inline-flex min-h-11 items-center gap-1 rounded-sm text-foreground/65 underline decoration-foreground/25 underline-offset-4 hover:text-foreground hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
    >
      <span aria-hidden="true" className="back-link-arrow inline-block">
        ←
      </span>
      {label}
    </Link>
  );
}
