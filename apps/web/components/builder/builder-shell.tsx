"use client";

import { useState } from "react";

import { AuthStep } from "@/components/builder/steps/auth-step";
import { DatabaseStep } from "@/components/builder/steps/database-step";
import { DownloadStep } from "@/components/builder/steps/download-step";
import { ExtrasStep } from "@/components/builder/steps/extras-step";
import { FrameworkStep } from "@/components/builder/steps/framework-step";
import { OrmStep } from "@/components/builder/steps/orm-step";
import { PreviewStep } from "@/components/builder/steps/preview-step";
import { ProjectStep } from "@/components/builder/steps/project-step";
import { StylingUiStep } from "@/components/builder/steps/styling-ui-step";

import {
  type BuilderConfigPatch,
  updateBuilderConfig,
} from "@/lib/builder/builder-state";
import { builderSteps } from "@/lib/builder/steps";
import {
  validateAuthStep,
  validateDatabaseStep,
  validateExtrasStep,
  validateFrameworkStep,
  validateOrmStep,
  validatePreviewStep,
  validateProjectStep,
  validateStylingUiStep,
} from "@/lib/builder/validation";
import { WizardNavigation } from "./wizard-navigation";
import { WizardProgress } from "./wizard-progress";
import { WizardStepPanel } from "./wizard-step-panel";
import { ProjectSummary } from "./project-summary";

import { presetConfig, type Preset } from "@/lib/builder/presets";

export function BuilderShell({ preset = "minimal" }: { preset?: Preset }) {
  const [builderState, setBuilderState] = useState(() => ({
    config: presetConfig(preset),
  }));
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  const currentStep = builderSteps[currentStepIndex];
  const isFirstStep = currentStepIndex === 0;
  const isLastStep = currentStepIndex === builderSteps.length - 1;
  const projectStepValidation = validateProjectStep(builderState.config);
  const frameworkStepValidation = validateFrameworkStep(builderState.config);
  const stylingUiStepValidation = validateStylingUiStep(builderState.config);
  const databaseStepValidation = validateDatabaseStep(builderState.config);
  const ormStepValidation = validateOrmStep(builderState.config);
  const authStepValidation = validateAuthStep(builderState.config);
  const extrasStepValidation = validateExtrasStep(builderState.config);
  const previewStepValidation = validatePreviewStep(builderState.config);
  const isProjectStep = currentStep.id === "project";
  const isFrameworkStep = currentStep.id === "framework";
  const isStylingUiStep = currentStep.id === "styling-ui";
  const isDatabaseStep = currentStep.id === "database";
  const isOrmStep = currentStep.id === "orm";
  const isAuthStep = currentStep.id === "auth";
  const isExtrasStep = currentStep.id === "extras";
  const isPreviewStep = currentStep.id === "preview";
  const isDownloadStep = currentStep.id === "download";
  const isNextDisabled =
    (isProjectStep && !projectStepValidation.isValid) ||
    (isFrameworkStep && !frameworkStepValidation.isValid) ||
    (isStylingUiStep && !stylingUiStepValidation.isValid) ||
    (isDatabaseStep && !databaseStepValidation.isValid) ||
    (isOrmStep && !ormStepValidation.isValid) ||
    (isAuthStep && !authStepValidation.isValid) ||
    (isExtrasStep && !extrasStepValidation.isValid) ||
    (isPreviewStep && !previewStepValidation.isValid);

  function goBack() {
    setCurrentStepIndex((stepIndex) => Math.max(stepIndex - 1, 0));
  }

  function goNext() {
    if (isNextDisabled) {
      return;
    }

    setCurrentStepIndex((stepIndex) =>
      Math.min(stepIndex + 1, builderSteps.length - 1),
    );
  }

  function updateConfig(patch: BuilderConfigPatch) {
    setBuilderState((state) => updateBuilderConfig(state, patch));
  }

  return (
    <main className="builder wrap">
      <WizardProgress index={currentStepIndex} onReturn={setCurrentStepIndex} />
      <div className="builder-content">
        <WizardStepPanel
          step={currentStep}
          stepNumber={currentStepIndex + 1}
          totalSteps={builderSteps.length}
        >
          {isProjectStep ? (
            <ProjectStep
              config={builderState.config}
              validation={projectStepValidation}
              onConfigChange={updateConfig}
            />
          ) : null}
          {isFrameworkStep ? (
            <FrameworkStep
              config={builderState.config}
              validation={frameworkStepValidation}
            />
          ) : null}
          {isStylingUiStep ? (
            <StylingUiStep
              config={builderState.config}
              validation={stylingUiStepValidation}
              onConfigChange={updateConfig}
            />
          ) : null}
          {isDatabaseStep ? (
            <DatabaseStep
              config={builderState.config}
              validation={databaseStepValidation}
              onConfigChange={updateConfig}
            />
          ) : null}
          {isOrmStep ? (
            <OrmStep
              config={builderState.config}
              validation={ormStepValidation}
              onConfigChange={updateConfig}
            />
          ) : null}
          {isAuthStep ? (
            <AuthStep
              config={builderState.config}
              validation={authStepValidation}
              onConfigChange={updateConfig}
            />
          ) : null}
          {isExtrasStep ? (
            <ExtrasStep
              config={builderState.config}
              validation={extrasStepValidation}
              onConfigChange={updateConfig}
            />
          ) : null}
          {isPreviewStep ? (
            <PreviewStep
              config={builderState.config}
              validation={previewStepValidation}
            />
          ) : null}
          {isDownloadStep ? (
            <DownloadStep
              config={builderState.config}
              validation={previewStepValidation}
            />
          ) : null}
        </WizardStepPanel>
        <WizardNavigation
          isFirstStep={isFirstStep}
          isLastStep={isLastStep}
          isNextDisabled={isNextDisabled}
          onBack={goBack}
          onNext={goNext}
        />
      </div>

      <ProjectSummary config={builderState.config} />
    </main>
  );
}
