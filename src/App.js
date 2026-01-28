import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Highlights from './components/Highlights';
import Testimonials from './components/Testimonials';
import About from './components/About';
import Footer from './components/Footer';
function App() {
	return (
		<div className="App">
			<Navbar />
			<Hero />
			<Highlights />
			<Testimonials />
			<About />
			<Footer />
		</div>
	);
}

export default App;
