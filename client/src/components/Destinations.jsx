import "./Destinations.css";

function Destinations() {
  const destinations = [
    {
      name: "Goa Escape",
      info: "Beaches, sunsets and smooth road trips",
      image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=900&q=80",
    },
    {
      name: "Jaipur Heritage",
      info: "Palaces, culture and city discovery",
      image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=900&q=80",
    },
    {
      name: "Manali Adventure",
      info: "Mountain roads and fresh landscapes",
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
    },
    {
      name: "Kerala Retreat",
      info: "Backwaters, greenery and comfort travel",
      image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80",
    },
    {
      name: "Mumbai City Ride",
      info: "Urban energy with premium cab support",
      image: "https://images.unsplash.com/photo-1595658658481-d53d3f999875?auto=format&fit=crop&w=900&q=80",
    },
    {
      name: "Rishikesh Tour",
      info: "Spiritual travel and scenic drives",
      image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80",
    },
  ];

  return (
    <section className="section" id="destinations">
      <div className="container">
        <span className="section-tag">Top Destinations</span>
        <h2 className="section-title">Explore India’s most loved travel routes</h2>
        <p className="section-subtitle">
          Clean destination cards, premium imagery and balanced spacing for a strong modern travel feel.
        </p>

        <div className="destination-grid">
          {destinations.map((item) => (
            <div key={item.name} className="destination-card">
              <img src={item.image} alt={item.name} />
              <div className="destination-overlay">
                <h3>{item.name}</h3>
                <p>{item.info}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Destinations;