"use client";

import { useState } from "react";
import type { BaseForgeConfig } from "@baseforge/schema";

import { DependencyList } from "@/components/builder/preview/dependency-list";
import { EnvVarList } from "@/components/builder/preview/env-var-list";
import { FileTreePreview } from "@/components/builder/preview/file-tree-preview";
import { ScriptList } from "@/components/builder/preview/script-list";
import { StackSummary } from "@/components/builder/preview/stack-summary";
import { createBuilderPreview } from "@/lib/builder/preview";
import type { PreviewStepValidation } from "@/lib/builder/validation";

type PreviewStepProps = {
  config: BaseForgeConfig;
  validation: PreviewStepValidation;
};

export function PreviewStep({ config, validation }: PreviewStepProps) {
  const [view, setView] = useState("Files");
  const errorMessages = Object.values(validation.errors).filter(Boolean);

  if (!validation.isValid) {
    return (
      <div
        role="alert"
        className="rounded-md border border-destructive bg-background p-4 text-sm text-destructive"
      >
        {errorMessages[0] ?? "Fix the selected stack before previewing."}
      </div>
    );
  }

  let preview: ReturnType<typeof createBuilderPreview>;

  try {
    preview = createBuilderPreview(config);
  } catch {
    return (
      <div
        role="alert"
        className="rounded-md border border-destructive bg-background p-4 text-sm text-destructive"
      >
        Preview is unavailable for this selection. Review the selected stack and
        try again.
      </div>
    );
  }

  return (
    <div className="review">
      <div role="group" aria-label="Preview details" className="review-switch">
        {["Files", "Stack", "Packages", "Scripts & env"].map((label) => (
          <button
            type="button"
            key={label}
            aria-pressed={view === label}
            onClick={() => setView(label)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="space-y-3" key={view}>
        {view === "Files" && (
          <FileTreePreview
            projectName={config.name}
            filePaths={preview.filePaths}
          />
        )}
        {view === "Stack" && <StackSummary items={preview.stackSummary} />}
        {view === "Packages" && (
          <>
            <DependencyList
              title="Dependencies"
              dependencies={preview.dependencies}
            />
            <DependencyList
              title="Dev dependencies"
              dependencies={preview.devDependencies}
            />
          </>
        )}
        {view === "Scripts & env" && (
          <>
            <ScriptList scripts={preview.scripts} />
            <EnvVarList envVars={preview.envVars} />
          </>
        )}
      </div>
    </div>
  );
}
