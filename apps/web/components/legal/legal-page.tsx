import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { SiteShell } from "@/components/landing/site-shell";
import { CopyButton } from "@/components/landing/copy-button";
import { LegalContents, type ContentsItem } from "./legal-contents";
import "./legal.css";

type DocumentKind = "privacy" | "terms";

const titles = { privacy: "Privacy Policy", terms: "Terms of Service" };

type LegalPageProps = {
  page: DocumentKind;
  description: string;
  lastUpdated: string;
  items: ContentsItem[];
  children: ReactNode;
};

export function LegalPage({
  page,
  description,
  lastUpdated,
  items,
  children,
}: LegalPageProps) {
  const related = page === "privacy" ? "terms" : "privacy";
  return (
    <SiteShell>
      <main className="legal wrap" id="legal-top">
        <header className="legal-header">
          <div>
            <span className="kicker">Legal</span>
            <h1>{titles[page]}</h1>
            <p>{description}</p>
            <div className="legal-date">Last updated: {lastUpdated}</div>
          </div>
          <DocumentMark page={page} />
        </header>
        <div className="legal-layout">
          <LegalContents items={items} />
          <article aria-label={titles[page]}>
            {children}
            <nav className="legal-links" aria-label="Legal navigation">
              <Link href={"/" + related}>
                {titles[related]} <ArrowUpRight size={16} />
              </Link>
              <a href="#legal-top">
                Back to top <ArrowUp size={15} />
              </a>
            </nav>
          </article>
        </div>
      </main>
    </SiteShell>
  );
}

function DocumentMark({ page }: { page: DocumentKind }) {
  return (
    <svg
      aria-hidden="true"
      className="document-mark"
      viewBox="0 0 320 210"
      fill="none"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <g stroke="#464646">
        <path
          strokeDasharray="3 5"
          d="M20 35H300M20 175H300M96 8V202M224 8V202M160 8V202M20 105H300"
        />
        <path
          stroke="#aaa"
          d="M90 35h12m-6-6v12M218 35h12m-6-6v12M90 175h12m-6-6v12M218 175h12m-6-6v12"
        />
      </g>
      {page === "privacy" ? (
        <>
          <path
            stroke="#888"
            fill="#111"
            d="M160 35l58 22v39q0 48-58 79-58-31-58-79V57Z"
          />
          <path
            stroke="currentColor"
            fill="#1c160c"
            d="M160 46l48 18v32q0 41-48 67-48-26-48-67V64Z"
          />
          <g stroke="currentColor" strokeWidth="2">
            <rect x="140" y="94" width="40" height="32" rx="4" />
            <path d="M148 94v-9a12 12 0 0 1 24 0v9M160 108v6" />
          </g>
        </>
      ) : (
        <>
          <path stroke="#777" fill="#111" d="M105 45h95v130h-95z" />
          <g stroke="currentColor">
            <path fill="#1c160c" d="M117 35h67l30 30v99h-97Z" />
            <path d="M184 35v30h30M136 84h59M136 97h59M136 110h37" />
            <path strokeWidth="2" d="M137 134l7 7 16-17" />
          </g>
        </>
      )}
    </svg>
  );
}

export function LegalSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={id + "-heading"}>
      <div className="legal-heading">
        <h2 id={id + "-heading"}>{title}</h2>
        <CopyButton anchor={id} label={"Copy link to " + title} />
      </div>
      <div className="legal-copy">{children}</div>
    </section>
  );
}
