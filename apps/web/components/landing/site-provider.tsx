"use client";
import { createContext, useContext, useState, type ReactNode } from "react";
import { MotionConfig, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Preset } from "@/lib/builder/presets";

const Selection = createContext<{
  preset: Preset;
  select: (preset: Preset) => void;
} | null>(null);
export function useSelection() {
  const value = useContext(Selection);
  if (!value) throw new Error("Missing SiteProvider");
  return value;
}
export function SiteProvider({ children }: { children: ReactNode }) {
  const [preset, select] = useState<Preset>("ui");
  return (
    <Selection.Provider value={{ preset, select }}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </Selection.Provider>
  );
}
export function OpenBuilder() {
  const onHomepage = usePathname() === "/";
  const { preset } = useSelection();
  return (
    <Link
      prefetch={false}
      className="action"
      href={onHomepage ? "/builder?preset=" + preset : "/builder"}
    >
      Open Builder <ArrowRight size={16} />
    </Link>
  );
}
export function Reveal({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={false}
      whileInView={{ y: [12, 0], opacity: [0.65, 1] }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
