import "../styles/Navbar.css";

const Navbar = () => {
	return (
		<nav className="navbar">
			<img src="/logo.svg" alt="Little Lemon" className="logo" />
			<ul className="nav-links">
				<li className="nav-link">
					<a href="#">Home</a>
				</li>
				<li className="nav-link">
					<a href="#">About</a>
				</li>
				<li className="nav-link">
					<a href="#">Menu</a>
				</li>
				<li className="nav-link">
					<a href="#">Reservations</a>
				</li>
				<li className="nav-link">
					<a href="#">Order Online</a>
				</li>
				<li className="nav-link">
					<a href="#">Login</a>
				</li>
			</ul>
		</nav>
	);
};

export default Navbar;
