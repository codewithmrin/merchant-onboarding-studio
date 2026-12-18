import "./ServiceCard.css";

interface ServiceCardProps {
  title: string;
  description: string;
}

function ServiceCard(props: ServiceCardProps) {
  return (
    <article className="service-card">
      <div className="service-icon">
        {props.title.charAt(0)}
      </div>

      <h3>{props.title}</h3>

      <p>{props.description}</p>

      <button className="select-button">
        Select
      </button>
    </article>
  );
}

export default ServiceCard;