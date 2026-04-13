import { FaArrowRight, FaMapMarkerAlt, FaShieldAlt, FaStar } from "react-icons/fa";
import "./Hero.css";

function Hero() {
  const stats = [
    { value: "25K+", label: "Happy Travelers" },
    { value: "120+", label: "Routes Covered" },
    { value: "4.9/5", label: "Customer Rating" },
  ];

  return (
    <section className="hero" id="home">
      <div className="hero-bg"></div>
      <div className="hero-overlay"></div>

      <div className="container hero-grid">
        {/* LEFT */}
        <div className="hero-content">
          <span className="hero-tag">Trusted Cab & Travel Partner</span>

          <h1>
            Travel Anywhere in India with <span>Comfort, Trust & Reliability</span>
          </h1>

          <p>
            Explore India with comfort, safety and unforgettable experiences.
            Premium cab service, custom tours and seamless travel booking.
          </p>

          <div className="hero-actions">
            <a href="#booking" className="primary-btn">
              Book Your Ride <FaArrowRight />
            </a>

            <a href="#packages" className="secondary-btn">
              View Packages
            </a>
          </div>

          <div className="hero-highlights">
            <div><FaShieldAlt /> Verified Drivers</div>
            <div><FaMapMarkerAlt /> Pan India Routes</div>
            <div><FaStar /> Premium Experience</div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="hero-visual">
          <div className="hero-glass">
            <div className="hero-badge">Premium Cab Booking</div>

            <h3>Luxury road journeys designed for modern travelers</h3>

            <p>
              Airport rides, outstation trips, tours and city travel with
              clean cars and reliable service.
            </p>

            <div className="hero-stats">
              {stats.map((item) => (
                <div key={item.label} className="hero-stat-item">
                  <h4>{item.value}</h4>
                  <p>{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;