"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FileCode2, FolderOpen, FolderTree, Layers } from "lucide-react";
import type { Preset } from "@/lib/builder/presets";
import { useSelection } from "./site-provider";

type Example = { id: Preset; label: string; files: string[]; count: number };

export function ProjectPreview({ examples }: { examples: Example[] }) {
  const { preset, select } = useSelection();
  const { files, count } = examples.find((item) => item.id === preset)!;
  const [previous, setPrevious] = useState(files);
  const manifest = useRef<HTMLDivElement>(null);
  // Put changed paths first, and keep placeholder files below the source files.
  const rank = (path: string) =>
    !previous.includes(path)
      ? 0
      : path.includes(".gitkeep")
        ? 3
        : path.startsWith(".")
          ? 2
          : 1;
  const shown = [...files].sort((a, b) => rank(a) - rank(b));
  return (
    <div className="preview panel">
      <div className="panel-top">
        <FolderTree size={16} />
        Project preview <span className="ml-auto small-type">my-app/</span>
      </div>
      <div className="choices" role="group" aria-label="Project preset">
        {examples.map((item) => (
          <button
            key={item.id}
            aria-pressed={preset === item.id}
            onClick={() => {
              if (item.id === preset) return;
              setPrevious(files);
              manifest.current?.scrollTo(0, 0);
              select(item.id);
            }}
          >
            {item.id === preset && (
              <motion.span
                layoutId="selected-preset"
                transition={{ duration: 0.22 }}
              />
            )}
            {item.label}
          </button>
        ))}
      </div>
      <div className="preview-body">
        <div
          className="manifest"
          ref={manifest}
          tabIndex={0}
          aria-label="Project files"
          role="region"
        >
          <div className="flex items-center gap-2 mb-2 text-white">
            <FolderOpen size={15} />
            my-app
          </div>
          <AnimatePresence initial={false} mode="popLayout">
            {shown.map((file) => (
              <motion.div
                key={file}
                layout="position"
                className="file-row"
                title={file}
                initial={{ opacity: 0, x: -8 }}
                animate={{
                  opacity: 1,
                  x: 0,
                  color: previous.includes(file)
                    ? "#bdbdbd"
                    : ["#F5A524", "#F5A524", "#bdbdbd"],
                }}
                exit={{ opacity: 0, x: -6 }}
                transition={{ duration: 0.25, color: { duration: 1.2 } }}
              >
                <FileCode2 size={14} />
                <span>{file}</span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        <Blueprint
          layers={preset === "minimal" ? 1 : preset === "ui" ? 2 : 3}
        />
      </div>
      <div className="panel-bottom" aria-live="polite">
        <Layers size={14} />
        {files.length} files <span>/</span> {count} dependencies
      </div>
    </div>
  );
}

function Blueprint({ layers }: { layers: number }) {
  return (
    <div className="blueprint" aria-hidden>
      <svg viewBox="0 0 240 280" fill="none" strokeLinejoin="round">
        <g stroke="#444" strokeDasharray="3 4">
          <path d="M20 30V238M220 30V238M120 5V275M0 167L240 47M0 47L240 167M0 190L240 70M0 70L240 190" />
        </g>
        {[0, 1, 2].map((i) => (
          <motion.g
            key={i}
            initial={false}
            animate={{
              y: 184 - i * 49 - (3 - layers) * 21,
              opacity: i < layers ? 1 : 0.15,
            }}
            transition={{ duration: 0.35 }}
          >
            <g stroke={i === layers - 1 ? "#F5A524" : "#aaa"} strokeWidth=".9">
              <path d="M20 0L120 50L220 0V11L120 61L20 11Z" fill="#151515" />
              <path d="M120 50V61M20 4L120 54L220 4" opacity=".55" />
              <path
                d="M20 0L120 -50L220 0L120 50Z"
                fill={i === layers - 1 ? "#34240e" : "#242424"}
              />
              {Array.from({ length: 9 }, (_, n) => (
                <path
                  key={n}
                  opacity=".35"
                  d={`M${30 + n * 10} ${-5 - n * 5}l100 50M${210 - n * 10} ${-5 - n * 5}l-100 50`}
                />
              ))}
            </g>
          </motion.g>
        ))}
        <path d="M10 15h10m-5 -5v10m205 235h10m-5 -5v10" stroke="#888" />
      </svg>
    </div>
  );
}
