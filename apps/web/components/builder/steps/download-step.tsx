"use client";

import { FileArchive } from "lucide-react";
import { CopyButton } from "@/components/landing/copy-button";
import { useMemo, useState } from "react";

import type { BaseForgeConfig } from "@baseforge/schema";

import { DownloadButton } from "@/components/builder/download/download-button";
import { DownloadStatus } from "@/components/builder/download/download-status";
import {
  GenerateProjectApiError,
  generateProjectRequest,
} from "@/lib/api/client";
import { createBuilderPreview } from "@/lib/builder/preview";
import type { PreviewStepValidation } from "@/lib/builder/validation";
import { createProjectZip } from "@/lib/download/create-project-zip";

type DownloadStatusState = "idle" | "generating" | "success" | "error";

type DownloadStepProps = {
  config: BaseForgeConfig;
  validation: PreviewStepValidation;
};

export function DownloadStep({ config, validation }: DownloadStepProps) {
  const [status, setStatus] = useState<DownloadStatusState>("idle");
  const [message, setMessage] = useState<string | undefined>();
  const previewState = useMemo(() => {
    try {
      return {
        preview: createBuilderPreview(config),
        error: undefined,
      };
    } catch {
      return {
        preview: undefined,
        error: "Preview is unavailable for this selection.",
      };
    }
  }, [config]);
  const isGenerating = status === "generating";

  async function downloadProject() {
    if (!validation.isValid) {
      setStatus("error");
      setMessage(getValidationMessage(validation.errors));
      return;
    }

    if (previewState.error) {
      setStatus("error");
      setMessage("Review the selected stack before generating.");
      return;
    }

    setStatus("generating");
    setMessage("Preparing project zip...");

    try {
      const response = await generateProjectRequest(config);
      const zipBlob = await createProjectZip(response.project);

      triggerBrowserDownload(zipBlob, `${response.project.name}.zip`);
      setStatus("success");
      setMessage("ZIP download prepared.");
    } catch (error) {
      setStatus("error");
      setMessage(getErrorMessage(error));
    }
  }

  const commands = [
    "cd " + config.name,
    config.packageManager + " install",
    config.packageManager === "npm" ? "npm run dev" : "pnpm dev",
  ].join("\n");
  return (
    <div className="space-y-5">
      <div className="archive">
        <FileArchive size={32} />
        <div className="min-w-0">
          <h2>{config.name}.zip</h2>
          <p>
            {previewState.preview?.filePaths.length ?? 0} files ·{" "}
            {config.packageManager}
          </p>
        </div>
        <DownloadButton
          isGenerating={isGenerating}
          onClick={() => void downloadProject()}
        />
      </div>
      <DownloadStatus status={status} message={message} />
      <div className="install">
        <h2>Run locally</h2>
        <p>
          Extract the ZIP, then run these commands from the folder containing
          your project.
        </p>
        <div>
          <pre>
            <code>{commands}</code>
          </pre>
          <CopyButton text={commands} />
        </div>
        <p>
          Review the generated README for environment variables and feature
          setup. BaseForge does not install or run your code.
        </p>
      </div>
    </div>
  );
}

function getValidationMessage(errors: PreviewStepValidation["errors"]): string {
  return (
    Object.values(errors).find((error): error is string => Boolean(error)) ??
    "Fix the selected stack before generating."
  );
}

function getErrorMessage(error: unknown): string {
  if (error instanceof GenerateProjectApiError) {
    return error.message;
  }

  if (error instanceof Error && error.name === "UnsafeZipPathError") {
    return "Generated files did not pass safety checks. Review the selection and try again.";
  }

  return "Could not create the ZIP file. Retry in a moment.";
}

function triggerBrowserDownload(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = fileName;
  anchor.rel = "noopener";
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}
