import { useState } from "react";
import { services } from "../data/services.ts";
import ServiceCard from "../components/ServiceCard";
import NavBar from "./static/NavBar";
import PageHeader from "./static/PageHeader";
import ProgressContainer from "./static/ProgressContainer";

import "./Landing.css";

function Landing() {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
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

  return (
    <>
      <NavBar />

      <main className="container">
        <PageHeader />
        <ProgressContainer />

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

          <div className="footer-actions">
            <p aria-live="polite">
              {selectedCount} service{selectedCount !== 1 ? "s" : ""} selected
            </p>
            <span className="button-group">
              {hasSelection && selectedCount < services.length && (
                <button
                  className="button clear-selection-button"
                  onClick={() => setSelectedServices([])}
                >
                  Clear Selection
                </button>
              )}

              <button
                className="button select-all-button"
                onClick={handleSelectAllToggle}
              >
                {allSelected ? "Deselect All" : "Select All"}
              </button>

              <button
                className="button continue-button"
                disabled={!hasSelection}
              >
                Continue →
              </button>
            </span>
          </div>
        </section>
      </main>
    </>
  );
}

export default Landing;
