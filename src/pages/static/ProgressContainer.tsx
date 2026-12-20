import "./ProgressContainer.css";
import type { Step } from "../../types/onboarding.ts";

function ProgressContainer(props: { currentStep: Step }) {
  const { currentStep } = props;
  const steps: { id: Step; label: string }[] = [
    { id: "services", label: "Services" },
    { id: "configuration", label: "Configuration" },
    { id: "review", label: "Review" },
  ];
  return (
    <div className="progress-container">
      {steps.map((step) => (
        <div
          key={step.id}
          className={`step ${currentStep === step.id ? "active" : ""}`}
        >
          <span>{steps.indexOf(step) + 1}</span>
          {step.label}
        </div>
      ))}
    </div>
  );
}

export default ProgressContainer;
