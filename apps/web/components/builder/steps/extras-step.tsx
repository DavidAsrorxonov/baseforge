import { dockerMetadata, type BaseForgeConfig } from "@baseforge/schema";
import type { BuilderConfigPatch } from "@/lib/builder/builder-state";
import type { ExtrasStepValidation } from "@/lib/builder/validation";
import { OptionGroup } from "../option-group";

type ExtrasStepProps = {
  config: BaseForgeConfig;
  validation: ExtrasStepValidation;
  onConfigChange: (patch: BuilderConfigPatch) => void;
};
export function ExtrasStep({
  config,
  validation,
  onConfigChange,
}: ExtrasStepProps) {
  return (
    <>
      <OptionGroup
        name="docker"
        legend="Docker Compose"
        options={dockerMetadata}
        selected={config.docker}
        noneLabel="No Docker setup"
        requiresPostgres={config.database !== "postgres"}
        error={Object.values(validation.errors).find(Boolean)}
        onSelect={(docker) => onConfigChange({ docker })}
      />
      <p className="build-note">
        Every project includes a README and .env.example file.
      </p>
    </>
  );
}
