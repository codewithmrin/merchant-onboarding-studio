interface ServiceCardProps {
    title: string;
    description: string;
}

function ServiceCard(props: ServiceCardProps) {
    return (<div>
        <h2>{props.title}</h2>
        <p>{props.description}</p>
        <button>Select</button>
    </div>);
}

export default ServiceCard;