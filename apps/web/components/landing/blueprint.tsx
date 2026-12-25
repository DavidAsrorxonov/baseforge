"use client";
import { motion } from "motion/react";
export function Blueprint({ layers }: { layers: number }) {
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
