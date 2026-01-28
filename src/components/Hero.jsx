import "../styles/Hero.css";

const Hero = () => {
	return (
		<section className="hero">
			<div className="hero-inner">
				<div className="hero-content">
					<h1 className="hero-title">Little Lemon</h1>
					<p className="hero-name">Chicago</p>
					<p className="hero-description">
						We are a family-owned Mediterranean restaurant, focused on traditional recipes served with a modern twist.
					</p>
					<button className="hero-button">Reserve a Table</button>
				</div>

				<img className="hero-image" src="/restaurantfood.jpg" alt="Delicious Mediterranean food" />
			</div>
		</section>
	);
};

export default Hero;
