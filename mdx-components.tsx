import hljs from "highlight.js";
import type { MDXComponents } from "mdx/types";
import type { ComponentProps } from "react";

function Code({ className, children, ...props }: ComponentProps<"code">) {
  const language = className?.match(/(?:^|\s)language-(\S+)/)?.[1];

  if (
    typeof children !== "string" ||
    !language ||
    ["txt", "text", "plaintext"].includes(language.toLowerCase()) ||
    !hljs.getLanguage(language)
  ) {
    return <code {...props} className={className}>{children}</code>;
  }

  // Highlight.js escapes the source text before wrapping the tokens.
  const { value } = hljs.highlight(children, { language });

  return (
    <code
      {...props}
      className={`${className} hljs`}
      dangerouslySetInnerHTML={{ __html: value }}
    />
  );
}

function Table(props: ComponentProps<"table">) {
  return (
    <div
      aria-label="Scrollable table"
      className="overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
      role="region"
      tabIndex={0}
    >
      <table {...props} />
    </div>
  );
}

export function useMDXComponents(): MDXComponents {
  return { code: Code, table: Table };
}
