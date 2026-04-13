import { FaShieldAlt, FaClock, FaCarSide, FaHeadset } from "react-icons/fa";
import "./WhyChooseUs.css";

function WhyChooseUs() {
  const items = [
    {
      icon: <FaShieldAlt />,
      title: "Safe & Trusted Rides",
      text: "Verified drivers, clean vehicles and reliable support for stress-free travel across India.",
    },
    {
      icon: <FaClock />,
      title: "On-Time Pickup",
      text: "We focus on punctual service so your airport, city and outstation rides stay smooth and efficient.",
    },
    {
      icon: <FaCarSide />,
      title: "Comfortable Fleet",
      text: "Premium seating, maintained cars and flexible travel options designed for comfort on every route.",
    },
    {
      icon: <FaHeadset />,
      title: "24/7 Support",
      text: "Friendly booking assistance and quick customer help whenever you need ride guidance or support.",
    },
  ];

  return (
    <section className="section" id="about">
      <div className="container">
        <span className="section-tag">Why Choose PP Cabs</span>
        <h2 className="section-title">Built for premium travel, trusted by modern riders</h2>
        <p className="section-subtitle">
          Every detail is designed to give you a clean, safe and premium experience without broken layouts or confusion.
        </p>

        <div className="why-grid">
          {items.map((item) => (
            <div key={item.title} className="why-card card-dark">
              <div className="why-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;