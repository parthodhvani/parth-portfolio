import type { ReactNode } from "react";

const TOKEN =
  /(\/\/.*$)|('[^']*')|(\$\w+)|\b(public|function|fn|return|new|use)\b|\b([A-Z]\w*)\b|(->|::)(\w+)/g;

/** Minimal PHP highlighter for the decorative hero snippet. */
export function highlightPhp(line: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let key = 0;
  for (const match of line.matchAll(TOKEN)) {
    const index = match.index ?? 0;
    if (index > last) out.push(line.slice(last, index));
    const [full, comment, string, variable, keyword, className, arrow, member] = match;
    if (comment)
      out.push(
        <span key={key++} className="text-fg-subtle">
          {comment}
        </span>,
      );
    else if (string)
      out.push(
        <span key={key++} className="text-accent">
          {string}
        </span>,
      );
    else if (variable)
      out.push(
        <span key={key++} className="text-[#93c5fd]">
          {variable}
        </span>,
      );
    else if (keyword)
      out.push(
        <span key={key++} className="text-violet">
          {keyword}
        </span>,
      );
    else if (className)
      out.push(
        <span key={key++} className="text-amber">
          {className}
        </span>,
      );
    else if (arrow) {
      out.push(
        <span key={key++} className="text-fg-subtle">
          {arrow}
        </span>,
      );
      out.push(
        <span key={key++} className="text-fg">
          {member}
        </span>,
      );
    } else out.push(full);
    last = index + full.length;
  }
  if (last < line.length) out.push(line.slice(last));
  return out;
}
