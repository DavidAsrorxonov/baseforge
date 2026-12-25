import { describe, it, expect } from "vitest";
import {
  BaseForgeConfigSchema,
  defaultBaseForgeConfig,
  validateCompatibility,
} from "@baseforge/schema";
import { presetConfig, presetIds, resolvePreset } from "./presets";
import { createBuilderPreview } from "./preview";

describe("homepage presets", () => {
  it.each(presetIds)("builds a compatible %s project", (id) => {
    const config = presetConfig(resolvePreset(id));
    expect(BaseForgeConfigSchema.parse(config)).toEqual(config);
    expect(validateCompatibility(config)).toEqual([]);
    const { filePaths } = createBuilderPreview(config);
    expect(filePaths).toContain("app/page.tsx");
    expect(filePaths).toEqual(
      expect.arrayContaining(["components/.gitkeep", "lib/.gitkeep"]),
    );
    expect(filePaths.includes("components/ui/button.tsx")).toBe(
      id !== "minimal",
    );
    for (const file of [
      "auth.ts",
      "prisma/schema.prisma",
      "docker-compose.yml",
    ]) {
      expect(filePaths.includes(file)).toBe(id === "full-stack");
    }
  });
  it("keeps the builder defaults for missing, invalid, or duplicate query parameters", () => {
    for (const input of [undefined, "unknown", "toString", ["ui", "minimal"]]) {
      expect(presetConfig(resolvePreset(input))).toEqual(
        defaultBaseForgeConfig,
      );
    }
  });
});
