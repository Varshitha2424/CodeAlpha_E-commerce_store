import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => (
  <footer className="footer">

    <div className="footer-top">

      {/* Brand */}
      <div className="footer-brand">
        <h3>🛒 ShopApp</h3>
        <p>
          Your one-stop shop for the best products at unbeatable prices.
          Built with modern web technologies.
        </p>
      </div>

      {/* Quick Links */}
      <div className="footer-col">
        <h4>Quick Links</h4>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/products">Products</Link></li>
          <li><Link to="/cart">Cart</Link></li>
          <li><Link to="/register">Register</Link></li>
        </ul>
      </div>

      {/* Categories */}
      <div className="footer-col">
        <h4>Categories</h4>
        <ul>
          <li><Link to="/products">Electronics</Link></li>
          <li><Link to="/products">Footwear</Link></li>
          <li><Link to="/products">Bags</Link></li>
          <li><Link to="/products">Accessories</Link></li>
        </ul>
      </div>

      {/* Contact */}
      <div className="footer-col">
        <h4>Contact</h4>
        <ul>
          <li><a href="mailto:support@shopapp.com">support@shopapp.com</a></li>
          <li><a href="tel:+919876543210">+91 98765 43210</a></li>
          <li><span>Hyderabad, India</span></li>
        </ul>
      </div>

    </div>

    {/* Bottom bar */}
    <div className="footer-bottom">
      <span>© {new Date().getFullYear()} ShopApp. All rights reserved.</span>
      <div className="footer-tech">
        <span className="tech-tag">React</span>
        <span className="tech-tag">Node.js</span>
        <span className="tech-tag">Express</span>
        <span className="tech-tag">MySQL</span>
      </div>
    </div>

  </footer>
);

export default Footer;