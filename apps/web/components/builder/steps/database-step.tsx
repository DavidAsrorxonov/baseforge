import { databaseMetadata, type BaseForgeConfig } from "@baseforge/schema";
import type { BuilderConfigPatch } from "@/lib/builder/builder-state";
import type { DatabaseStepValidation } from "@/lib/builder/validation";
import { OptionGroup } from "../option-group";

type DatabaseStepProps = {
  config: BaseForgeConfig;
  validation: DatabaseStepValidation;
  onConfigChange: (patch: BuilderConfigPatch) => void;
};
export function DatabaseStep({
  config,
  validation,
  onConfigChange,
}: DatabaseStepProps) {
  return (
    <>
      <OptionGroup
        name="database"
        legend="Database"
        options={databaseMetadata}
        selected={config.database}
        noneLabel="No database"
        error={Object.values(validation.errors).find(Boolean)}
        onSelect={(database) =>
          onConfigChange(
            database === "none"
              ? { database, orm: "none", docker: "none" }
              : { database },
          )
        }
      />
      {(config.docker !== "none" || config.orm !== "none") && (
        <p className="build-note">
          Removing PostgreSQL also clears Prisma and Docker Compose.
        </p>
      )}
    </>
  );
}
