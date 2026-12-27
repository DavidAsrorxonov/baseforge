"use client";

import { ChevronDown, List } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export type ContentsItem = { id: string; label: string };

export function LegalContents({ items }: { items: ContentsItem[] }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const sections = items.map((item) => document.getElementById(item.id));
    function trackSection() {
      const atEnd =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;
      const index = sections.findLastIndex(
        (section) => section && section.getBoundingClientRect().top <= 154,
      );
      setActive(atEnd ? items.length - 1 : Math.max(0, index));
    }
    trackSection();
    window.addEventListener("scroll", trackSection, { passive: true });
    window.addEventListener("resize", trackSection);
    return () => {
      window.removeEventListener("scroll", trackSection);
      window.removeEventListener("resize", trackSection);
    };
  }, [items]);

  useEffect(() => {
    const container = list.current;
    const link = container?.children[active];
    if (!container || !link) return;
    const bounds = container.getBoundingClientRect();
    const entry = link.getBoundingClientRect();
    if (entry.bottom > bounds.bottom)
      container.scrollTop += entry.bottom - bounds.bottom;
    if (entry.top < bounds.top) container.scrollTop += entry.top - bounds.top;
  }, [active, open]);

  return (
    <nav
      className="legal-contents"
      aria-label="On this page"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="small-type">On this page</div>
      <button
        ref={toggle}
        type="button"
        aria-controls="legal-index"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <List size={16} />
        <span>{items[active].label}</span>
        <ChevronDown size={16} />
      </button>
      <ol ref={list} id="legal-index">
        {items.map(({ id, label }, index) => (
          <li key={id}>
            <a
              href={"#" + id}
              aria-current={active === index ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              <span aria-hidden>{String(index + 1).padStart(2, "0")}</span>
              {label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
