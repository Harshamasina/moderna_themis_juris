import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';
import { CONTACT_EMAIL, footerLinks, legalLinks } from '../content/site';

const Footer = () => (
  <footer className="site-footer">
    <div className="footer-shell glass-panel">
      <div className="footer-grid">
        <div className="footer-brand">
          <img src={logo} alt="" className="footer-logo" />
          <div className="footer-brand-copy">
            <h2>Moderna Themis Juris</h2>
            <p>
              A full-service law firm advising companies, founders, institutions and families.
            </p>
          </div>
        </div>
        <nav className="footer-links" aria-label="Footer">
          <h3>Navigate</h3>
          <ul>
            {footerLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="footer-contact">
          <h3>Connect</h3>
          <a href={`mailto:${CONTACT_EMAIL}`} className="footer-contact-link">
            {CONTACT_EMAIL}
          </a>
          <span>Hyderabad, Telangana, India</span>
        </div>
      </div>
      <div className="footer-meta">
        <span>© {new Date().getFullYear()} Moderna Themis Juris OPC.</span>
        <ul className="footer-legal">
          {legalLinks.map((link) => (
            <li key={link.to}>
              <Link to={link.to}>{link.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </footer>
);

export default Footer;
