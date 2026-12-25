"use client";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useRef, useState } from "react";
import { GitHub } from "@/components/icons/github";
import { OpenBuilder } from "./site-provider";

export function LandingNav({
  docs,
  builder,
}: {
  docs: boolean;
  builder: boolean;
}) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header
      className="site-header"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap flex items-center gap-4">
        <Link
          prefetch={false}
          href="/"
          className={builder ? "brand" : "brand mr-auto"}
        >
          <Image
            src="/favicon/favicon-96x96.png"
            width="30"
            height="30"
            alt=""
          />
          BaseForge
        </Link>
        {builder && (
          <span className="mr-auto flex items-center gap-3 text-sm text-muted-foreground">
            <span aria-hidden>/</span>Builder
          </span>
        )}
        <button
          ref={toggle}
          className="order-last md:hidden p-1"
          aria-label="Toggle navigation"
          aria-controls="main-nav"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          aria-label="Main"
          id="main-nav"
          data-open={open}
          onClick={() => setOpen(false)}
        >
          <Link prefetch={false} href="/#supported-stack">
            Stack
          </Link>
          <Link prefetch={false} href="/#cli">
            CLI
          </Link>
          <Link
            prefetch={false}
            href="/docs"
            aria-current={docs ? "page" : undefined}
          >
            Docs
          </Link>
          <a
            href="https://github.com/DavidAsrorxonov/baseforge"
            className="flex items-center gap-2"
          >
            <GitHub className="size-4" />
            GitHub
          </a>
        </nav>
        {!builder && <OpenBuilder docs={docs} />}
      </div>
    </header>
  );
}
