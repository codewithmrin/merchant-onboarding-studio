import { useState } from "react";
import { services } from "../data/services.ts";
import ServiceCard from "../components/ServiceCard";
import NavBar from "./static/NavBar";
import PageHeader from "./static/PageHeader";
import ProgressContainer from "./static/ProgressContainer";
import type { Step } from "../types/onboarding.ts";

import "./Landing.css";

function Landing() {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [currentStep, setCurrentStep] = useState<Step>("services");
  const selectedCount = selectedServices.length;
  const hasSelection = selectedCount > 0;
  const allSelected = services.length > 0 && selectedCount === services.length;
  const showClearSelection =
    currentStep === "services" && hasSelection && !allSelected;
  const selectedServiceDetails = services.filter((service) =>
    selectedServices.includes(service.id),
  );
  const serviceLabel = selectedCount === 1 ? "service" : "services";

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
    if (!hasSelection) return;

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
        <ProgressContainer currentStep={currentStep} />
        <div className="section-container">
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
                You have selected {selectedCount} {serviceLabel}. Configure them
                below.
              </p>

              <div className="service-grid">
                {selectedServiceDetails.map((service) => (
                  <ServiceCard
                    key={service.id}
                    title={service.title}
                    description={service.description}
                    isSelected={true}
                    onToggle={() => handleServiceToggle(service.id)}
                  />
                ))}
              </div>
            </section>
          )}
          {currentStep === "review" && (
            <section className="review-section">
              <h2>Review your selections</h2>

              <p className="section-description">
                You have selected {selectedCount} {serviceLabel}. Review them
                below.
              </p>

              <div className="service-grid">
                {selectedServiceDetails.map((service) => (
                  <ServiceCard
                    key={service.id}
                    title={service.title}
                    description={service.description}
                    isSelected={true}
                    onToggle={() => handleServiceToggle(service.id)}
                  />
                ))}
              </div>
            </section>
          )}

          <div className="footer-actions">
            {currentStep !== "review" && (
              <p aria-live="polite">
                {selectedCount} {serviceLabel} selected
              </p>
            )}
            <span className="button-group">
              {currentStep !== "services" && (
                <button
                  className="button back-button"
                  onClick={handleBack}
                  type="button"
                >
                  ← Back
                </button>
              )}
              {showClearSelection && (
                <button
                  className="button clear-selection-button"
                  onClick={() => setSelectedServices([])}
                  type="button"
                >
                  Clear Selection
                </button>
              )}

              {currentStep === "services" && (
                <button
                  className="button select-all-button"
                  onClick={handleSelectAllToggle}
                  type="button"
                >
                  {allSelected ? "Deselect All" : "Select All"}
                </button>
              )}

              {currentStep === "review" ? (
                <button type="button" className="button primary-button">
                  Submit
                </button>
              ) : (
                <button
                  type="button"
                  className="button primary-button"
                  disabled={!hasSelection}
                  onClick={handleNext}
                >
                  Continue →
                </button>
              )}
            </span>
          </div>
        </div>
      </main>
    </>
  );
}

export default Landing;
