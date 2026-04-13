import { FaQuoteLeft, FaStar } from "react-icons/fa";
import "./Reviews.css";

const reviews = [
  {
    name: "Aarav Sharma",
    role: "Business Traveler",
    text: "Amazing service. The cab was clean, the driver was professional, and the full journey felt smooth and premium from start to finish.",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
    rating: 5,
  },
  {
    name: "Priya Mehta",
    role: "Airport Transfer",
    text: "Booked an airport ride and everything was perfectly on time. The experience felt reliable, safe and very comfortable.",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
    rating: 5,
  },
  {
    name: "Rahul Verma",
    role: "Family Tour",
    text: "Very professional drivers and comfortable cars. The booking flow was simple and the whole trip was managed really well.",
    img: "https://randomuser.me/api/portraits/men/65.jpg",
    rating: 5,
  },
  {
    name: "Sneha Kapoor",
    role: "City Explorer",
    text: "Used their local city tour and absolutely loved it. Great support, clean cab and a very polished travel experience.",
    img: "https://randomuser.me/api/portraits/women/68.jpg",
    rating: 5,
  },
  {
    name: "Imran Khan",
    role: "Outstation Ride",
    text: "Affordable, comfortable and dependable. The driver was courteous and the full ride felt very safe and smooth.",
    img: "https://randomuser.me/api/portraits/men/22.jpg",
    rating: 5,
  },
  {
    name: "Neha Singh",
    role: "Solo Traveler",
    text: "I really liked the safety and cleanliness. Customer support was responsive and the entire experience felt premium.",
    img: "https://randomuser.me/api/portraits/women/30.jpg",
    rating: 5,
  },
];

function Reviews() {
  return (
    <section className="reviews section" id="reviews">
      <div className="container">
        <div className="reviews-header">
          <span className="section-tag">Testimonials</span>
          <h2 className="section-title">Loved by travelers across India</h2>
          <p className="section-subtitle">
            Real stories from customers who trusted PP Cabs for airport rides,
            city travel, outstation routes and premium tour journeys.
          </p>
        </div>

        <div className="reviews-grid">
          {reviews.map((review, index) => (
            <div className="review-card" key={index}>
              <div className="review-glow"></div>

              <div className="review-top">
                <div className="review-avatar-wrap">
                  <img src={review.img} alt={review.name} className="review-avatar" />
                </div>

                <div className="review-user-info">
                  <h3>{review.name}</h3>
                  <span>{review.role}</span>
                </div>

                <div className="review-quote">
                  <FaQuoteLeft />
                </div>
              </div>

              <div className="review-stars">
                {[...Array(review.rating)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>

              <p className="review-text">“{review.text}”</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Reviews;