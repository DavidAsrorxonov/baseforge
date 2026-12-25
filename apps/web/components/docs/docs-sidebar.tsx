"use client";
import { useState, useEffect, useRef } from "react";
import { List, ChevronDown } from "lucide-react";
import { motion } from "motion/react";
import { docsNavItems, groupName } from "./docs-content";

export type DocsNavItem = { id: string; label: string };
type Outline = { id: string; label: string }[];

export function DocsSidebar() {
  const [active, setActive] = useState<string>("overview");
  const [sub, setSub] = useState("");
  const [headings, setHeadings] = useState<Outline>([]);
  const menu = useRef<HTMLDetailsElement>(null);
  const sidebar = useRef<HTMLElement>(null);
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>(".reading section"),
    );
    const headings = sections.map((section) =>
      Array.from(section.querySelectorAll<HTMLElement>("h3[id]")),
    );
    const outlines = headings.map((group) =>
      group.map((h) => ({ id: h.id, label: h.textContent ?? "" })),
    );
    function track() {
      const line = window.innerWidth < 1024 ? 150 : 110;
      const index = Math.max(
        0,
        sections.findLastIndex(
          (section) => section.getBoundingClientRect().top <= line,
        ),
      );
      setActive(sections[index].id);
      setHeadings(outlines[index]);
      setSub(
        headings[index].findLast((h) => h.getBoundingClientRect().top <= line)
          ?.id ?? "",
      );
    }
    const observer = new IntersectionObserver(track, {
      rootMargin: "-90px 0px -35% 0px",
    });
    sections.concat(headings.flat()).forEach((node) => observer.observe(node));
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("resize", track);
    track();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", track);
      window.removeEventListener("resize", track);
    };
  }, []);
  useEffect(() => {
    const nav = sidebar.current;
    const link = nav?.querySelector<HTMLElement>("[aria-current]");
    if (nav && link) {
      const rect = link.getBoundingClientRect(),
        bounds = nav.getBoundingClientRect();
      if (rect.bottom > bounds.bottom || rect.top < bounds.top)
        nav.scrollTop += rect.top - bounds.top - 80;
    }
  }, [active]);
  function links(mobile: boolean) {
    return docsNavItems.map((item, index) => (
      <div key={item.id}>
        {groupName(index) !== groupName(index - 1) && (
          <div className="rail-title">{groupName(index)}</div>
        )}
        <a
          href={"#" + item.id}
          aria-current={active === item.id ? "location" : undefined}
          onClick={() => {
            if (menu.current) menu.current.open = false;
          }}
        >
          {active === item.id && !mobile && (
            <motion.span layoutId="active-doc" transition={{ duration: 0.2 }} />
          )}
          {item.label}
        </a>
      </div>
    ));
  }
  return (
    <>
      <nav
        ref={sidebar}
        aria-label="Documentation sections"
        className="rail left-rail"
      >
        {links(false)}
      </nav>
      <details
        ref={menu}
        className="mobile-docs"
        onKeyDown={(event) => {
          if (event.key === "Escape") event.currentTarget.open = false;
        }}
      >
        <summary>
          <List size={16} />
          {docsNavItems.find((item) => item.id === active)?.label}
          <ChevronDown size={16} className="ml-auto" />
        </summary>
        <nav aria-label="Mobile documentation sections" className="rail">
          {links(true)}
        </nav>
      </details>
      <nav aria-label="On this page" className="rail right-rail">
        {headings.length > 1 && (
          <>
            <div className="rail-title">On this page</div>
            {headings.map((h) => (
              <a
                href={"#" + h.id}
                key={h.id}
                aria-current={sub === h.id ? "location" : undefined}
              >
                {h.label}
              </a>
            ))}
          </>
        )}
      </nav>
    </>
  );
}
