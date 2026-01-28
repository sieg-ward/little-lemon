import "../styles/Footer.css";

const Footer = () => {
	return (
		<footer className="footer">
			<div className="footer-container">
				<div className="footer-section">
					<img
						src="/logo.svg"
						alt="Little Lemon"
						className="footer-logo"
						onError={(e) => (e.target.style.display = "none")}
					/>
				</div>
				<div className="footer-section">
					<h4 className="footer-title">Navigation</h4>
					<ul className="footer-links">
						<li>
							<a href="#">Home</a>
						</li>
						<li>
							<a href="#">About</a>
						</li>
						<li>
							<a href="#">Menu</a>
						</li>
						<li>
							<a href="#">Reservations</a>
						</li>
						<li>
							<a href="#">Order Online</a>
						</li>
						<li>
							<a href="#">Login</a>
						</li>
					</ul>
				</div>
				<div className="footer-section">
					<h4 className="footer-title">Contact</h4>
					<ul className="footer-links">
						<li>123 Main Street</li>
						<li>Chicago, IL 60601</li>
						<li>Phone: (312) 555-0123</li>
						<li>Email: info@littlelemon.com</li>
					</ul>
				</div>
				<div className="footer-section">
					<h4 className="footer-title">Social Media</h4>
					<ul className="footer-links">
						<li>
							<a href="#">Facebook</a>
						</li>
						<li>
							<a href="#">Instagram</a>
						</li>
						<li>
							<a href="#">Twitter</a>
						</li>
					</ul>
				</div>
			</div>
			<div className="footer-bottom">
				<p>&copy; 2026 Little Lemon. All rights reserved.</p>
			</div>
		</footer>
	);
};

export default Footer;
