import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaArrowRight,
} from "react-icons/fa";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand-col">
            <a href="#home" className="footer-brand">
              <div className="footer-logo">PP</div>
              <div>
                <h3>PP Cabs</h3>
                <p>Premium Cab & Travel Service</p>
              </div>
            </a>

            <p className="footer-desc">
              Travel Anywhere in India with Comfort, Trust & Reliability.
              Explore India with comfort, safety and unforgettable experiences.
            </p>

            <div className="footer-socials">
              <a href="#" aria-label="Facebook">
                <FaFacebookF />
              </a>
              <a href="#" aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href="#" aria-label="Twitter">
                <FaTwitter />
              </a>
            </div>
          </div>

          <div className="footer-links-col">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home"><FaArrowRight /> Home</a></li>
              <li><a href="#services"><FaArrowRight /> Services</a></li>
              <li><a href="#destinations"><FaArrowRight /> Destinations</a></li>
              <li><a href="#packages"><FaArrowRight /> Packages</a></li>
              <li><a href="#booking"><FaArrowRight /> Booking</a></li>
            </ul>
          </div>

          <div className="footer-links-col">
            <h4>Support</h4>
            <ul>
              <li><a href="#"><FaArrowRight /> Help Center</a></li>
              <li><a href="#"><FaArrowRight /> Terms & Conditions</a></li>
              <li><a href="#"><FaArrowRight /> Privacy Policy</a></li>
              <li><a href="#"><FaArrowRight /> Refund Policy</a></li>
              <li><a href="#"><FaArrowRight /> Contact Us</a></li>
            </ul>
          </div>

          <div className="footer-contact-col">
            <h4>Contact</h4>

            <div className="footer-contact-item">
              <span className="contact-icon">
                <FaPhoneAlt />
              </span>
              <div>
                <h5>Phone</h5>
                <p>+91 98765 43210</p>
              </div>
            </div>

            <div className="footer-contact-item">
              <span className="contact-icon">
                <FaEnvelope />
              </span>
              <div>
                <h5>Email</h5>
                <p>travelpro@gmail.com</p>
              </div>
            </div>

            <div className="footer-contact-item">
              <span className="contact-icon">
                <FaMapMarkerAlt />
              </span>
              <div>
                <h5>Location</h5>
                <p>Nagpur, India</p>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 PP Cabs. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;