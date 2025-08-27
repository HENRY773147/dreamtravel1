/*import "./FooterStyles.css";
import { Link } from "react-router-dom";
import '@fortawesome/fontawesome-free/css/all.min.css';


const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <h1>Dream Travel</h1>
          <p>“Travel is the only thing you buy that makes you richer.”</p>
        </div>
        <div className="footer-socials">
          <a href="/">
  <i className="fab fa-facebook-f"></i>
</a>
<a href="/">
  <i className="fab fa-instagram"></i>
</a>
<a href="/">
  <i className="fab fa-twitter"></i>
</a>
<a href="/">
  <i className="fab fa-youtube"></i>
</a>

        </div>
      </div>

      <div className="footer-bottom">
        <div>
          <h4>Explore</h4>
          <a href="/">Destinations</a>
          <a href="/">Packages</a>
          <a href="/">Map</a>
          <a href="/">Guided Tours</a>
        </div>
        <div>
          <h4>Support</h4>
          <a href="/">Help Center</a>
          <a href="/">FAQs</a>
          <Link to="/Guider/guide-profile-form">Contact Us</Link>
        </div>
        <div>
          <h4>Legal</h4>
          <a href="/">Terms</a>
          <a href="/">Privacy</a>
          <a href="/">Cookies</a>
        </div>
        <div>
          <h4>Company</h4>
          <a href="/">About Us</a>
          <a href="/">Blog</a>
          <a href="/">Careers</a>
        </div>
      </div>
      <p className="footer-credit">© 2025 Dream Travel. All rights reserved.</p>
    </footer>
  );
};

export default Footer;*/

import "./FooterStyles.css"; 
import { Link } from "react-router-dom";
import '@fortawesome/fontawesome-free/css/all.min.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <h1>Dream Travel</h1>
          <p>“Travel is the only thing you buy that makes you richer.”</p>
        </div>
        <div className="footer-socials">
          <a href="/"><i className="fab fa-facebook-f"></i></a>
          <a href="/"><i className="fab fa-instagram"></i></a>
          <a href="/"><i className="fab fa-twitter"></i></a>
          <a href="/"><i className="fab fa-youtube"></i></a>
        </div>
      </div>

      <div className="footer-bottom">
        <div>
          <h4>Explore</h4>
          <a href="/">Destinations</a>
          <a href="/">Packages</a>
          <a href="/">Map</a>
          <a href="/trip/SriLankaSafetyPage">Guided Tours</a>
         <a href="/trip/RecentMedia">Recent Media coverage</a>
         <a href="/trip/GettingAboutPage">Getting About</a>
          <a href="/trip/BudgetPage">BudgetPage</a>
          <a href="/trip/PackingSuggestionsPage">PackingSuggestions</a>
        </div>
        <div>
          <h4>Support</h4>
          <a href="/">Help Center</a>
          <a href="/">FAQs</a>
          <Link to="/Guider/guide-profile-form">Contact Us</Link>
        </div>
        <div>
          <h4>Legal</h4>
          <a href="/">Terms</a>
          <a href="/">Privacy</a>
          <a href="/">Cookies</a>
        </div>
        <div>
          <h4>Company</h4>
          <a href="/">About Us</a>
          <a href="/">Blog</a>
          <a href="/">Careers</a>
        </div>

        {/* ✅ New Section for Weather & Chatbot */}
        <div>
          <h4>Tools</h4>
         <Link to="/weather"><i className="fas fa-cloud-sun"></i> Weather</Link>
<Link to="/chatbot"><i className="fas fa-robot"></i> Chatbot</Link>

        </div>
      </div>

      <p className="footer-credit">© 2025 Dream Travel. All rights reserved.</p>
    </footer>
  );
};

export default Footer;

