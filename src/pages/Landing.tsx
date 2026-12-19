import { useState } from "react";
import { services } from "../data/services.ts";
import type { Service } from "../types/service";
import ServiceCard from "../components/ServiceCard";
import Header from "./static/NavBar.tsx";
import PageHeader from "./static/PageHeader.tsx";
import ProgressContainer from "./static/ProgressContainer.tsx";

import "./Landing.css";


function Landing() {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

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
    if (selectedServices.length === services.length) {
      // If all services are selected, deselect all
      setSelectedServices([]);
    } else {
      // If not all services are selected, select all
      setSelectedServices(services.map((service) => service.id));
    }
  }

  return (
    <>
      <Header />

      <main className="container">
        <PageHeader />
        <ProgressContainer />

        <section className="service-section">
          <h2>Select your services</h2>

          <p className="section-description">
            Choose one or more services to enable for your store.
          </p>

          <div className="service-grid">
            {services.map((service: Service) => (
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
            <p>{selectedServices.length} service{selectedServices.length !== 1 ? "s" : ""} selected</p>
            <span className="button-group">
            {
                selectedServices.length > 0 && (
                <button className="button clear-selection-button" onClick={() => setSelectedServices([])}>
                    Clear Selection
                </button>
            )}

            <button className="button select-all-button" onClick={() => handleSelectAllToggle()}>
                {selectedServices.length === services.length ? "Deselect All" : "Select All"}
            </button>
            
            <button className="button continue-button" disabled={selectedServices.length === 0}>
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