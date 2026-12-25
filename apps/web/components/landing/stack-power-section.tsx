"use client";
import { useState, useRef } from "react";
import Image from "next/image";

import { Authjs } from "@/components/icons/authjs";
import { Docker } from "@/components/icons/docker";
import { Nextjs } from "@/components/icons/next";
import { NPM } from "@/components/icons/npm";
import { PostgreSQL } from "@/components/icons/postgresql";
import { Prisma } from "@/components/icons/prisma";
import { shadcnui } from "@/components/icons/shadcn";
import { TailwindCSS } from "@/components/icons/tailwind";
import { useInView } from "motion/react";

const tools = [
  [Nextjs, "Next.js", "Start with the App Router and TypeScript."],
  [PostgreSQL, "PostgreSQL", "Connect your app to a PostgreSQL database."],
  [TailwindCSS, "Tailwind CSS", "Style your pages with utility classes."],
  [
    shadcnui,
    "shadcn/ui",
    "Edit the included button component in your own project.",
  ],
  [Prisma, "Prisma", "Define a database schema and generate a typed client."],
  [
    Authjs,
    "Auth.js",
    "Add a credentials scaffold and supply your own user verification.",
  ],
  [Docker, "Docker", "Run PostgreSQL locally with Docker Compose."],
  [NPM, "npm", "Install dependencies and run project scripts."],
] as const;

export function StackPowerSection() {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);
  return (
    <>
      <div className="wiring" ref={ref} data-visible={visible}>
        <svg
          aria-hidden
          viewBox="0 0 1000 340"
          preserveAspectRatio="none"
          className="wires"
        >
          {tools.map(([, name], i) => {
            const y = 44 + Math.floor(i / 2) * 84;
            const path = `M 190 ${y} H ${i < 2 || i > 5 ? 310 : 260} L ${i < 2 || i > 5 ? 406 : 292} ${140 + Math.floor(i / 2) * 20} H 500`;
            return (
              <g
                key={name}
                transform={i % 2 ? "translate(1000) scale(-1 1)" : undefined}
              >
                <path d={path} stroke={active === i ? "#9e702c" : "#393939"} />
                <path
                  className="signal"
                  d={path}
                  pathLength="100"
                  style={{ animationDelay: -i * 0.71 + "s" }}
                />
              </g>
            );
          })}
        </svg>
        <div className="hub">
          <Image
            src="/favicon/web-app-manifest-192x192.png"
            alt="BaseForge"
            width={76}
            height={76}
          />
        </div>
        {tools.map(([Icon, name], i) => (
          <button
            key={name}
            type="button"
            aria-pressed={i === active}
            onFocus={() => setActive(i)}
            onMouseEnter={() => setActive(i)}
            onClick={() => setActive(i)}
          >
            <Icon aria-hidden className="size-6 grayscale" />
            {name}
          </button>
        ))}
      </div>
      <p className="stack-caption" aria-live="polite">
        <strong>{tools[active][1]}</strong> {tools[active][2]}
      </p>
    </>
  );
}
