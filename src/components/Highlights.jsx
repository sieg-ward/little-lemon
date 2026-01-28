import "../styles/Highlights.css";
import HighlightCard from "./HighlightCard";

const Highlights = () => {
	return (
		<div className="highlights">
			<div className="special-header">
				<h2 className="special-title">This Weeks Specials!</h2>
				<button className="special-button">Online Menu</button>
			</div>
			<div className="special-cards">
				<HighlightCard
					imageSrc="/greek-salad.jpg"
					altText="Greek Salad"
					title="Greek Salad"
					price="$12.99"
					description="The famous Greek salad of crispy lettuce, peppers, olives and our Chicago style feta cheese, garnished with crunchy garlic and rosemary croutons."
				/>
				<HighlightCard
					imageSrc="/bruchetta.svg"
					altText="Bruschetta"
					title="Bruschetta"
					price="$5.99"
					description="Our Bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil."
				/>
				<HighlightCard
					imageSrc="/lemon-dessert.jpg"
					altText="Lemon Dessert"
					title="Lemon Dessert"
					price="$5.00"
					description="This comes straight from grandma's recipe book, every last ingredient has been added with love."
				/>
			</div>
		</div>
	);
};

export default Highlights;
