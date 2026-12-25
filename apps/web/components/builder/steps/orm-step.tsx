import { ormMetadata, type BaseForgeConfig } from "@baseforge/schema";
import type { BuilderConfigPatch } from "@/lib/builder/builder-state";
import type { OrmStepValidation } from "@/lib/builder/validation";
import { OptionGroup } from "../option-group";

type OrmStepProps = {
  config: BaseForgeConfig;
  validation: OrmStepValidation;
  onConfigChange: (patch: BuilderConfigPatch) => void;
};
export function OrmStep({ config, validation, onConfigChange }: OrmStepProps) {
  return (
    <OptionGroup
      name="orm"
      legend="Object-relational mapper"
      options={ormMetadata}
      selected={config.orm}
      noneLabel="No ORM"
      requiresPostgres={config.database !== "postgres"}
      error={Object.values(validation.errors).find(Boolean)}
      onSelect={(orm) => onConfigChange({ orm })}
    />
  );
}
