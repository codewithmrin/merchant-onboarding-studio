import { useState } from "react";
import { services } from "../data/services.ts";
import ServiceCard from "../components/ServiceCard";
import NavBar from "./static/NavBar";
import PageHeader from "./static/PageHeader";
import ProgressContainer from "./static/ProgressContainer";

import "./Landing.css";
type Step = "services" | "configuration" | "review";

function Landing() {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [currentStep, setCurrentStep] = useState<Step>("services");
  const selectedCount = selectedServices.length;
  const hasSelection = selectedCount > 0;
  const allSelected = services.length > 0 && selectedCount === services.length;

  function handleServiceToggle(serviceId: string) {
    setSelectedServices((prevSelectedServices) => {
      if (prevSelectedServices.includes(serviceId)) {
        // If the service is already selected, remove it from the array
        return prevSelectedServices.filter((id) => id !== serviceId);
      }
      // If the service is not selected, add it to the array
      return [...prevSelectedServices, serviceId];
    });
  }

  function handleSelectAllToggle() {
    setSelectedServices(
      allSelected ? [] : services.map((service) => service.id),
    );
  }

  function handleNext() {
    if (currentStep === "services") {
      setCurrentStep("configuration");
    } else if (currentStep === "configuration") {
      setCurrentStep("review");
    }
  }

  function handleBack() {
    if (currentStep === "review") {
      setCurrentStep("configuration");
    } else if (currentStep === "configuration") {
      setCurrentStep("services");
    }
  }

  return (
    <>
      <NavBar />

      <main className="container">
        <PageHeader />
        <ProgressContainer />
        <section className="section-container">
            {currentStep === "services" && (
            <section className="service-section">
            <h2>Select your services</h2>

            <p className="section-description">
                Choose one or more services to enable for your store.
            </p>

            <div className="service-grid">
                {services.map((service) => (
                <ServiceCard
                    key={service.id}
                    title={service.title}
                    description={service.description}
                    isSelected={selectedServices.includes(service.id)}
                    onToggle={() => handleServiceToggle(service.id)}
                />
                ))}
            </div>
            </section>
            )}
            
            {currentStep === "configuration" && (
                <section className="configuration-section">
                    <h2>Configure your services</h2>

                    <p className="section-description">
                        You have selected {selectedCount} service{selectedCount !== 1 ? "s" : ""}. Configure them below.
                    </p>
                </section>
            )}
            {currentStep === "review" && (
                <section className="review-section">
                    <h2>Review your selections</h2>

                    <p className="section-description">
                        You have selected {selectedCount} service{selectedCount !== 1 ? "s" : ""}. Review them below.
                    </p>
                </section>
            )}

            <div className="footer-actions">
                {currentStep !== "review" && <p aria-live="polite">
                    {selectedCount} service{selectedCount !== 1 ? "s" : ""} selected
                </p>}
                <span className="button-group">
                    {currentStep !== "services" && (
                    <button className="button back-button" onClick={handleBack}>
                        ← Back
                    </button>
                    )}
                    {currentStep === "services" && hasSelection && selectedCount < services.length && (
                        <button
                        className="button clear-selection-button"
                        onClick={() => setSelectedServices([])}
                        >
                        Clear Selection
                        </button>
                    )}

                    {currentStep === "services" && (
                        <button
                        className="button select-all-button"
                        onClick={handleSelectAllToggle}
                        >
                        {allSelected ? "Deselect All" : "Select All"}
                        </button>
                    )}

                    {currentStep !== "review" && (
                        <button
                            className="button continue-button"
                            disabled={!hasSelection}
                            onClick={handleNext}
                        >
                            Continue →
                        </button>
                    )}
                    {currentStep === "review" && (
                        <button
                            className="button submit-button"
                        >
                            Submit
                        </button>
                    )}
                </span>
            </div>
          </section>
      </main>
    </>
  );
}

export default Landing;
