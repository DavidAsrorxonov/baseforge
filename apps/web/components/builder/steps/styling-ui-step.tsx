import { uiMetadata, type BaseForgeConfig } from "@baseforge/schema";
import type { BuilderConfigPatch } from "@/lib/builder/builder-state";
import type { StylingUiStepValidation } from "@/lib/builder/validation";
import { OptionGroup } from "../option-group";

type StylingUiStepProps = {
  config: BaseForgeConfig;
  validation: StylingUiStepValidation;
  onConfigChange: (patch: BuilderConfigPatch) => void;
};
export function StylingUiStep({
  config,
  validation,
  onConfigChange,
}: StylingUiStepProps) {
  return (
    <OptionGroup
      name="ui"
      legend="Component library"
      options={uiMetadata}
      selected={config.ui}
      noneLabel="No component library"
      error={Object.values(validation.errors).find(Boolean)}
      onSelect={(ui) => onConfigChange({ styling: "tailwind", ui })}
    />
  );
}
