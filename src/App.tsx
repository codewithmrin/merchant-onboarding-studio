import ServiceCard from "./components/ServiceCard";
import "./App.css";

function App() {
  return (
    <div className="app">
      <header className="navbar">
        <div className="navbar-content">
          <h2 className="brand">Merchant Studio</h2>

          <div className="profile">MR</div>
        </div>
      </header>

      <main className="container">
        <div className="page-header">
          <span className="eyebrow">GETTING STARTED</span>

          <h1>Welcome to Merchant Studio</h1>

          <p>
            Configure your checkout experience in three simple steps.
          </p>
        </div>

        <div className="progress-container">
          <div className="step active">
            <span>1</span>
            Services
          </div>

          <div className="step">
            <span>2</span>
            Configuration
          </div>

          <div className="step">
            <span>3</span>
            Review
          </div>
        </div>

        <section className="service-section">
          <h2>Select your services</h2>

          <p className="section-description">
            Choose one or more services to enable for your store.
          </p>

          <div className="service-grid">
            <ServiceCard
              title="Product Page Button"
              description="Enable checkout directly from your product pages."
            />

            <ServiceCard
              title="Cart Widget"
              description="Integrate checkout into your shopping cart."
            />

            <ServiceCard
              title="Express Checkout"
              description="Provide a faster checkout experience."
            />
          </div>

          <div className="footer-actions">
            <p>0 services selected</p>

            <button className="continue-button" disabled>
              Continue →
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;