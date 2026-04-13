import "./CTASection.css";
import { FaArrowRight, FaUserFriends, FaRupeeSign } from "react-icons/fa";

const vehicles = [
  {
    id: 1,
    type: "Sedan Car",
    ratePerKm: 14,
    capacity: 4,
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
    desc: "Best for couples and small family rides.",
  },
  {
    id: 2,
    type: "SUV",
    ratePerKm: 18,
    capacity: 6,
    image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1200&q=80",
    desc: "More space and comfort for longer travel.",
  },
  {
    id: 3,
    type: "Van",
    ratePerKm: 20,
    capacity: 8,
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80",
    desc: "Great for family tours and group bookings.",
  },
  {
    id: 4,
    type: "Bus",
    ratePerKm: 32,
    capacity: 24,
    image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1200&q=80",
    desc: "Best for events, tours and large group transport.",
  },
];

function CTASection() {
  return (
    <section className="cta-section section" id="fleet">
      <div className="container">
        <div className="cta-header">
          <span className="section-tag">Choose Your Ride</span>
          <h2 className="section-title">Travel options for every group size</h2>
          <p className="section-subtitle">
            Select from premium cars, SUVs, vans and buses with clear passenger
            capacity and transparent pricing per kilometer.
          </p>
        </div>

        <div className="vehicle-grid">
          {vehicles.map((vehicle) => (
            <div className="vehicle-card" key={vehicle.id}>
              <div className="vehicle-image-wrap">
                <img src={vehicle.image} alt={vehicle.type} />
              </div>

              <div className="vehicle-content">
                <h3>{vehicle.type}</h3>
                <p>{vehicle.desc}</p>

                <div className="vehicle-meta">
                  <div className="vehicle-chip">
                    <FaRupeeSign />
                    <span>{vehicle.ratePerKm}/km</span>
                  </div>

                  <div className="vehicle-chip">
                    <FaUserFriends />
                    <span>{vehicle.capacity} Seats</span>
                  </div>
                </div>

                <a href="#booking" className="vehicle-btn">
                  Book This Ride <FaArrowRight />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CTASection;