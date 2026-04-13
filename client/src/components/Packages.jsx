import { FaCheckCircle, FaClock, FaMapMarkedAlt } from "react-icons/fa";
import "./Packages.css";

function Packages() {
  const packages = [
    {
      title: "Weekend Getaway",
      price: "₹4,999",
      duration: "2 Days / 1 Night",
      features: ["Pickup & Drop", "Comfort Cab", "Custom Stops", "Driver Support"],
    },
    {
      title: "Family Explorer",
      price: "₹8,499",
      duration: "4 Days / 3 Nights",
      features: ["Spacious Vehicle", "Tour Assistance", "Flexible Timing", "City Coverage"],
    },
    {
      title: "Premium India Tour",
      price: "₹14,999",
      duration: "6 Days / 5 Nights",
      features: ["Premium Ride", "Hotel Support", "Tour Planning", "Dedicated Service"],
    },
  ];

  return (
    <section className="section" id="packages">
      <div className="container">
        <span className="section-tag">Tour Packages</span>
        <h2 className="section-title">Premium packages for unforgettable trips</h2>
        <p className="section-subtitle">
          Clear pricing, trip duration and premium inclusions presented in polished equal-height cards.
        </p>

        <div className="package-grid">
          {packages.map((pack) => (
            <div key={pack.title} className="package-card card-dark">
              <div className="package-top">
                <div>
                  <h3>{pack.title}</h3>
                  <p><FaClock /> {pack.duration}</p>
                </div>
                <span>{pack.price}</span>
              </div>

              <ul>
                {pack.features.map((feature) => (
                  <li key={feature}>
                    <FaCheckCircle /> {feature}
                  </li>
                ))}
              </ul>

              <a href="#booking" className="primary-btn package-btn">
                <FaMapMarkedAlt /> Book Package
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Packages;