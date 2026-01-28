import "../styles/About.css";

const About = () => {
	return (
		<section className="about">
			<div className="about-container">
				<div className="about-content">
					<h2 className="about-title">Little Lemon</h2>
					<h3 className="about-subtitle">Chicago</h3>
					<p className="about-description">
						Little Lemon opened in 1995 by two Italian brothers, Adrian and Mario. Despite the city's diversity, the two
						brothers recognized the lack of Mediterranean cuisine in Chicago, and were inspired to bring the flavors of
						their hometown in Italy to the people of Chicago.
					</p>
					<p className="about-description">
						The two brothers continue to oversee the Little Lemon restaurant, and have brought on board plenty of
						talented chefs with experience in Italian and Mediterranean cuisine. Our chefs have continued to develop the
						menu using family recipes, and their own personal flair.
					</p>
				</div>
				<div className="about-images">
					<img
						src="/mario-and-adrian-a.jpg"
						alt="Mario and Adrian A"
						className="about-image about-image-1"
						onError={(e) => (e.target.style.display = "none")}
					/>
					<img
						src="/mario-and-adrian-b.jpg"
						alt="Mario and Adrian B"
						className="about-image about-image-2"
						onError={(e) => (e.target.style.display = "none")}
					/>
				</div>
			</div>
		</section>
	);
};

export default About;
