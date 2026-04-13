import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WhyChooseUs from "./components/WhyChooseUs";
import Services from "./components/Services";
import Destinations from "./components/Destinations";
import Packages from "./components/Packages";
import Booking from "./components/Booking";
import Reviews from "./components/Reviews";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <Hero />
      <WhyChooseUs />
      <Services />
      <Destinations />
      <Packages />
      <Booking />
      <CTASection />
      <Reviews />
      <Footer />
    </div>
  );
}

export default App;