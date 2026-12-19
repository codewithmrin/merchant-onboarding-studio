import "./ServiceCard.css";

interface ServiceCardProps {
  title: string;
  description: string;
  isSelected: boolean;
  onToggle: () => void;
}

function ServiceCard(props: ServiceCardProps) {
  return (
    <article 
      className={`service-card ${props.isSelected ? "selected" : ""}`}
    >
      <div className="service-icon">
        {props.title.charAt(0)}
      </div>

      <h3>{props.title}</h3>

      <p>{props.description}</p>

      <button 
        type="button"
        className="select-button"
        onClick={props.onToggle}
        aria-pressed={props.isSelected}
      >
        {props.isSelected ? "Selected ✓" : "Select"}
      </button>
    </article>
  );
}

export default ServiceCard;