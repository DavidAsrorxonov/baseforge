import { Check } from "lucide-react";
import {
  frameworkMetadata,
  languageMetadata,
  projectStructureMetadata,
  routerMetadata,
  type BaseForgeConfig,
  type OptionMetadata,
} from "@baseforge/schema";

import type { FrameworkStepValidation } from "@/lib/builder/validation";

type FrameworkStepProps = {
  config: BaseForgeConfig;
  validation: FrameworkStepValidation;
};

type FrameworkSummaryItem = {
  label: string;
  metadata: OptionMetadata;
};

function findMetadata<TValue extends string>(
  metadata: readonly OptionMetadata<TValue>[],
  value: TValue,
): OptionMetadata<TValue> {
  return metadata.find((item) => item.value === value) ?? metadata[0];
}

export function FrameworkStep({ config, validation }: FrameworkStepProps) {
  const summaryItems: FrameworkSummaryItem[] = [
    {
      label: "Framework",
      metadata: findMetadata(frameworkMetadata, config.framework),
    },
    {
      label: "Language",
      metadata: findMetadata(languageMetadata, config.language),
    },
    {
      label: "Router",
      metadata: findMetadata(routerMetadata, config.router),
    },
    {
      label: "Project structure",
      metadata: findMetadata(projectStructureMetadata, config.projectStructure),
    },
  ];

  const errorMessages = Object.values(validation.errors).filter(Boolean);

  return (
    <div className="foundation">
      {errorMessages.length > 0 && <p role="alert">{errorMessages[0]}</p>}
      {summaryItems.map(({ label, metadata }) => (
        <div key={label}>
          <Check size={16} />
          <div>
            <h2>{metadata.label}</h2>
            <p>{metadata.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
