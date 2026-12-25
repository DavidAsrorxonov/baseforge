import {
  defaultBaseForgeConfig,
  type BaseForgeConfig,
} from "@baseforge/schema";

export const presets = {
  minimal: { label: "Minimal", options: {} },
  ui: { label: "UI", options: { ui: "shadcn" } },
  "full-stack": {
    label: "Full Stack",
    options: {
      ui: "shadcn",
      database: "postgres",
      orm: "prisma",
      auth: "authjs-credentials",
      docker: "postgres",
    },
  },
} as const satisfies Record<
  string,
  { label: string; options: Partial<BaseForgeConfig> }
>;

export type Preset = keyof typeof presets;
export const presetIds = Object.keys(presets) as Preset[];

export function resolvePreset(value?: string | string[]): Preset {
  return presetIds.find((id) => id === value) ?? "minimal";
}

export function presetConfig(id: Preset): BaseForgeConfig {
  return { ...defaultBaseForgeConfig, ...presets[id].options };
}
