import { authMetadata, type BaseForgeConfig } from "@baseforge/schema";
import type { BuilderConfigPatch } from "@/lib/builder/builder-state";
import type { AuthStepValidation } from "@/lib/builder/validation";
import { OptionGroup } from "../option-group";

type AuthStepProps = {
  config: BaseForgeConfig;
  validation: AuthStepValidation;
  onConfigChange: (patch: BuilderConfigPatch) => void;
};
export function AuthStep({
  config,
  validation,
  onConfigChange,
}: AuthStepProps) {
  return (
    <>
      <OptionGroup
        name="auth"
        legend="Authentication provider"
        options={authMetadata}
        selected={config.auth}
        noneLabel="No authentication"
        error={Object.values(validation.errors).find(Boolean)}
        onSelect={(auth) => onConfigChange({ auth })}
      />
      {config.auth !== "none" && (
        <p className="build-note">
          The credentials scaffold needs your own user lookup and password
          verification.
        </p>
      )}
    </>
  );
}
