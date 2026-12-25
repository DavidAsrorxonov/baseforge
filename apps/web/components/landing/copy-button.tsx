"use client";
import { useEffect, useRef, useState } from "react";
import { Check, Copy, Link2, TriangleAlert } from "lucide-react";

export function CopyButton({
  text,
  anchor,
  label = "Copy",
}: {
  text?: string;
  anchor?: string;
  label?: string;
}) {
  const [status, setStatus] = useState("");
  const timer = useRef<number>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(
        anchor ? new URL("#" + anchor, location.href).href : (text ?? ""),
      );
      setStatus("Copied");
    } catch {
      setStatus("Copy failed");
    }
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus(""), 1800);
  }
  const Icon =
    status === "Copied"
      ? Check
      : status
        ? TriangleAlert
        : anchor
          ? Link2
          : Copy;
  return (
    <button
      type="button"
      onClick={copy}
      className="copy"
      title={status || label}
      aria-label={status || label}
    >
      <Icon key={status} size={15} className={status ? "text-primary" : ""} />
      <span
        role="status"
        className={anchor || label === "Copy command" ? "sr-only" : ""}
      >
        {status || label}
      </span>
    </button>
  );
}
