import { useEffect, useRef, type ReactNode } from "react";
import type { BuilderStep, BuilderStepId } from "@/lib/builder/steps";

const headings: Record<BuilderStepId, [string, string]> = {
  project: ["Project setup", "Name your project and choose a package manager."],
  framework: [
    "Framework",
    "These settings are included in every Next.js project.",
  ],
  "styling-ui": [
    "Styling and UI",
    "Tailwind CSS is included. Choose how to build your interface.",
  ],
  database: ["Database", "Choose whether to include a PostgreSQL connection."],
  orm: ["ORM", "Choose how your app will work with data."],
  auth: ["Authentication", "Choose a starting point for signing in."],
  extras: ["Extras", "Configure local development with Docker Compose."],
  preview: [
    "Project preview",
    "Review your files and dependencies before generating the ZIP.",
  ],
  download: [
    "Download project",
    "Generate your project files and save them as a ZIP archive.",
  ],
};
export function WizardStepPanel({
  step,
  stepNumber,
  totalSteps,
  children,
}: {
  step: BuilderStep;
  stepNumber: number;
  totalSteps: number;
  children: ReactNode;
}) {
  const previous = useRef(step.id);
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (previous.current === step.id) return;
    previous.current = step.id;
    title.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [step.id]);
  const [heading, description] = headings[step.id];
  return (
    <section key={step.id} className="step-panel" aria-labelledby="step-title">
      <div className="kicker">
        Step {String(stepNumber).padStart(2, "0")} /{" "}
        {String(totalSteps).padStart(2, "0")}
      </div>
      <h1 ref={title} id="step-title" tabIndex={-1}>
        {heading}
      </h1>
      <p className="step-description">{description}</p>
      {children}
    </section>
  );
}
