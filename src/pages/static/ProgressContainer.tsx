import "./ProgressContainer.css";

function ProgressContainer(props: { currentStep: "services" | "configuration" | "review" }) {
  const { currentStep } = props;
  return (
    <div className="progress-container">
      <div className={`step ${currentStep === "services" ? "active" : ""}`}>
        <span>1</span>
        Services
      </div>

      <div className={`step ${currentStep === "configuration" ? "active" : ""}`}>
        <span>2</span>
        Configuration
      </div>

      <div className={`step ${currentStep === "review" ? "active" : ""}`}>
        <span>3</span>
        Review
      </div>
    </div>
  );
}

export default ProgressContainer;
