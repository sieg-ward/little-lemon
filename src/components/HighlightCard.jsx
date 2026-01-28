import "../styles/HighlightCard.css";

const HighlightCard = ({ imageSrc, altText, title, price, description }) => {
	return (
		<div className="highlight-card">
			<img className="highlight-image" src={imageSrc} alt={altText} />
			<div className="highlight-name">
				<h3>{title}</h3>
				<p className="highlight-price">{price}</p>
			</div>
			<p className="description">{description}</p>
			<div className="highlight-button">
				<button>Order a Delivery</button>
				<img src="/dish-icon.svg" alt="Delivery Icon" />
			</div>
		</div>
	);
};

export default HighlightCard;
