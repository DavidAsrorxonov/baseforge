"use client";

import { OptionGroup } from "../option-group";
import { Folder } from "lucide-react";
import { useState } from "react";

import {
  packageManagerMetadata,
  type BaseForgeConfig,
  type PackageManagerOption,
} from "@baseforge/schema";

import type { BuilderConfigPatch } from "@/lib/builder/builder-state";
import type { ProjectStepValidation } from "@/lib/builder/validation";

type ProjectStepProps = {
  config: BaseForgeConfig;
  validation: ProjectStepValidation;
  onConfigChange: (patch: BuilderConfigPatch) => void;
};

export function ProjectStep({
  config,
  validation,
  onConfigChange,
}: ProjectStepProps) {
  const [nameTouched, setNameTouched] = useState(false);
  const showNameError = nameTouched && validation.errors.name;

  function updateProjectName(name: string) {
    setNameTouched(true);
    onConfigChange({ name });
  }

  function updatePackageManager(packageManager: PackageManagerOption) {
    onConfigChange({ packageManager });
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <label htmlFor="project-name" className="text-sm font-medium">
          Project name
        </label>
        <div className="project-input">
          <Folder size={17} />
          <input
            id="project-name"
            name="project-name"
            type="text"
            value={config.name}
            onBlur={() => setNameTouched(true)}
            onChange={(event) => updateProjectName(event.target.value)}
            aria-invalid={showNameError ? "true" : "false"}
            aria-describedby={
              showNameError
                ? "project-name-help project-name-error"
                : "project-name-help"
            }
            placeholder="my-app"
            spellCheck={false}
            autoCapitalize="none"
          />
        </div>
        <p id="project-name-help" className="text-sm text-muted-foreground">
          Use lowercase letters, numbers, and hyphen-separated words.
        </p>
        <p
          id="project-name-error"
          role={showNameError ? "alert" : undefined}
          aria-live="polite"
          className="min-h-5 text-sm text-destructive"
        >
          {showNameError ? validation.errors.name : ""}
        </p>
      </div>

      <OptionGroup
        name="package-manager"
        legend="Package manager"
        options={packageManagerMetadata}
        selected={config.packageManager}
        onSelect={updatePackageManager}
        error={validation.errors.packageManager}
      />
    </div>
  );
}
