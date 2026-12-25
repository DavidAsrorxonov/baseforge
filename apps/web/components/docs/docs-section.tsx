import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { docsNavItems, groupName } from "./docs-content";
import { CopyButton } from "../landing/copy-button";

export function DocsSection({
  id,
  title,
  children,
}: {
  id: (typeof docsNavItems)[number]["id"];
  title: string;
  children: ReactNode;
}) {
  const index = docsNavItems.findIndex((item) => item.id === id);
  const prev = docsNavItems[index - 1],
    next = docsNavItems[index + 1];
  return (
    <section id={id} aria-labelledby={id + "-heading"}>
      <div className="crumb">
        Documentation <span>/</span> {groupName(index)}
      </div>
      <h2 id={id + "-heading"}>
        {title}
        <CopyButton anchor={id} label={"Copy link to " + title} />
      </h2>
      <div className="prose-body">{children}</div>
      <nav className="pager" aria-label={title + " navigation"}>
        {prev && (
          <a href={"#" + prev.id}>
            <ArrowLeft size={15} />
            {prev.label}
          </a>
        )}
        {next && (
          <a className="ml-auto text-right" href={"#" + next.id}>
            {next.label}
            <ArrowRight size={15} />
          </a>
        )}
      </nav>
    </section>
  );
}

// The documentation data uses backticks to mark paths, variables and commands.
export function InlineText({ children }: { children: string }) {
  return children
    .split("`")
    .map((part, index) => (index % 2 ? <code key={index}>{part}</code> : part));
}
