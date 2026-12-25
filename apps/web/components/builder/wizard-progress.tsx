import { Check } from "lucide-react";
import { builderSteps } from "@/lib/builder/steps";

export function WizardProgress({
  index,
  onReturn,
}: {
  index: number;
  onReturn: (index: number) => void;
}) {
  return (
    <nav className="step-rail" aria-label="Project steps">
      <div className="rail-caption">Configuration</div>
      <ol>
        {builderSteps.map((step, i) => (
          <li key={step.id}>
            <button
              type="button"
              onClick={() => onReturn(i)}
              disabled={i >= index}
              aria-current={index === i ? "step" : undefined}
              aria-label={step.label}
              title={step.label}
            >
              <span>{i < index ? <Check size={14} /> : i + 1}</span>
              <span>{step.label}</span>
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}
