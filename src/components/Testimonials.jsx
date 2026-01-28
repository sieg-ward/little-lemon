import "../styles/Testimonials.css";

const Testimonials = () => {
	const testimonials = [
		{
			id: 1,
			name: "Sarah Johnson",
			rating: 5,
			image: "/person1.jpg",
			review: "Amazing food and atmosphere! The Greek salad was fresh and delicious. Highly recommend!",
		},
		{
			id: 2,
			name: "Michael Chen",
			rating: 5,
			image: "/person2.jpg",
			review: "Best Mediterranean restaurant in Chicago. The service is excellent and the food is authentic.",
		},
		{
			id: 3,
			name: "Emily Davis",
			rating: 5,
			image: "/person3.jpg",
			review: "The lemon dessert is to die for! Family-friendly environment with great prices.",
		},
		{
			id: 4,
			name: "David Martinez",
			rating: 5,
			image: "/person4.jpg",
			review: "Fantastic experience! The bruschetta was perfectly seasoned. Will definitely come back.",
		},
	];

	return (
		<section className="testimonials">
			<div className="testimonials-container">
				<h2 className="testimonials-title">What Our Customers Say</h2>
				<div className="testimonials-grid">
					{testimonials.map((testimonial) => (
						<div key={testimonial.id} className="testimonial-card">
							<div className="testimonial-rating">
								{[...Array(testimonial.rating)].map((_, i) => (
									<span key={i} className="star">
										⭐
									</span>
								))}
							</div>
							<div className="testimonial-header">
								<img
									src={testimonial.image}
									alt={testimonial.name}
									className="testimonial-image"
									onError={(e) =>
										(e.target.src =
											'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="80" height="80"%3E%3Ccircle cx="40" cy="40" r="40" fill="%23495e57"/%3E%3Ctext x="50%25" y="50%25" text-anchor="middle" dy=".3em" fill="white" font-size="32" font-family="Arial"%3E' +
											testimonial.name.charAt(0) +
											"%3C/text%3E%3C/svg%3E")
									}
								/>
								<h3 className="testimonial-name">{testimonial.name}</h3>
							</div>
							<p className="testimonial-review">{testimonial.review}</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

export default Testimonials;
