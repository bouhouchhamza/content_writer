import type { TocHeading } from "@/lib/mdx";

type TableOfContentsProps = {
  headings?: TocHeading[];
};

export function TableOfContents({ headings = [] }: TableOfContentsProps) {
  if (!headings.length) {
    return null;
  }

  return (
    <nav className="toc" aria-label="Table of contents">
      <p>On this page</p>
      <ol>
        {headings.map((heading) => (
          <li key={heading.id} data-depth={heading.depth}>
            <a href={`#${heading.id}`}>{heading.text}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
