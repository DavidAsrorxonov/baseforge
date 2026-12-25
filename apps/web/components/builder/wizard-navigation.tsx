import { ArrowLeft, ArrowRight } from "lucide-react";

type WizardNavigationProps = {
  isFirstStep: boolean;
  isLastStep: boolean;
  isNextDisabled: boolean;
  onNext: () => void;
  onBack: () => void;
};
export function WizardNavigation({
  isFirstStep,
  isLastStep,
  isNextDisabled,
  onNext,
  onBack,
}: WizardNavigationProps) {
  return (
    <nav aria-label="Step navigation" className="step-actions">
      {!isFirstStep && (
        <button type="button" onClick={onBack}>
          <ArrowLeft size={16} />
          Back
        </button>
      )}
      {!isLastStep && (
        <button
          className="action ml-auto"
          type="button"
          disabled={isNextDisabled}
          onClick={onNext}
        >
          Next <ArrowRight size={16} />
        </button>
      )}
    </nav>
  );
}
