"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useInView } from "motion/react";
import { RotateCcw, Terminal } from "lucide-react";
import { CopyButton } from "./copy-button";
import { command } from "./command-card";
const output = [
  "Project name · my-app",
  "Package manager · npm",
  "UI library · shadcn/ui",
  "Database · PostgreSQL",
  "ORM · Prisma",
  "Created my-app in ./my-app",
];
const end = command.length + output.length;

const preference = "(prefers-reduced-motion: reduce)";
function listen(onChange: () => void) {
  const query = window.matchMedia(preference);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function CliDemoSection() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);
  const reduced = useSyncExternalStore(
    listen,
    () => window.matchMedia(preference).matches,
    () => false,
  );
  const [step, setStep] = useState(0);
  const frame = reduced ? end : step;
  useEffect(() => {
    if (!visible || frame >= end) return;
    const timer = setTimeout(
      () => setStep((value) => value + 1),
      frame < command.length ? 45 : 330,
    );
    return () => clearTimeout(timer);
  }, [frame, visible]);
  return (
    <div className="panel terminal" ref={ref}>
      <div className="panel-top">
        <Terminal size={16} />
        Terminal
        <div className="ml-auto flex items-center gap-2">
          {!reduced && (
            <button
              className="copy"
              aria-label="Replay terminal demo"
              onClick={() => setStep(0)}
            >
              <RotateCcw size={15} />
            </button>
          )}
          <CopyButton text={command} />
        </div>
      </div>
      <div className="screen" aria-hidden>
        <span className="text-primary">$ </span>
        {command.slice(0, frame)}
        {output.slice(0, Math.max(frame - command.length, 0)).map((line) => (
          <div key={line}>
            <span className="text-primary">✓ </span>
            {line}
          </div>
        ))}
      </div>
      <p className="sr-only">{[command, ...output].join(". ")}</p>
    </div>
  );
}
