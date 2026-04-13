import {
  FaTaxi,
  FaRoute,
  FaPlaneArrival,
  FaSuitcaseRolling,
  FaCity,
  FaArrowRight,
} from "react-icons/fa";
import "./Services.css";

function Services() {
  const services = [
    {
      icon: <FaTaxi />,
      title: "One Way Taxi",
      desc: "Reliable point-to-point travel with clean cars, professional drivers and smooth rides across cities.",
      image:
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
    },
    {
      icon: <FaRoute />,
      title: "Round Trip Taxi",
      desc: "Flexible return journeys designed for comfort, convenience and premium travel experiences.",
      image:
        "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1200&q=80",
    },
    {
      icon: <FaPlaneArrival />,
      title: "Airport Transfer",
      desc: "On-time airport pickups and drops with luggage-friendly cabs and stress-free coordination.",
      image:
        "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80",
    },
    {
      icon: <FaSuitcaseRolling />,
      title: "Tour Packages",
      desc: "Curated travel packages for scenic escapes, family trips and memorable vacations.",
      image:
        "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80",
    },
    {
      icon: <FaCity />,
      title: "Local City Tour",
      desc: "Explore the best attractions with private local rides, flexible stops and premium comfort.",
      image:
        "https://images.unsplash.com/photo-1470004914212-05527e49370b?auto=format&fit=crop&w=1200&q=80",
    },
  ];

  return (
    <section className="services section" id="services">
      <div className="container">
        <div className="services-header">
          <span className="section-tag">Our Services</span>
          <h2 className="section-title">Every ride is a smooth journey</h2>
          <p className="section-subtitle">
            Premium travel services crafted with a cinematic dark style, clean
            spacing and a luxury travel feel.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`service-card ${index >= 3 ? "bottom-card" : ""}`}
              style={{ backgroundImage: `url(${service.image})` }}
            >
              <div className="service-overlay"></div>

              <div className="service-content">
                <div className="service-icon">
                  {service.icon}
                </div>

                <div className="service-text">
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                </div>

                <a href="#booking" className="service-btn">
                  Book Now <FaArrowRight />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;