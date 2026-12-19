import "./ProgressContainer.css";

function ProgressContainer() {
    return (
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
    );
}

export default ProgressContainer;