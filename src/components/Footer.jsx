import { useSyncExternalStore } from 'react';
import { Link } from 'react-router-dom';
import { CONTACT_EMAIL, SITE_NAME, footerLinks, legalLinks } from '../content/site';
import Crest from './Crest';

const noUpdates = () => () => {};
const currentYear = () => new Date().getFullYear();

// Starts from the year the page was built, then follows the visitor's clock.
const Year = () => useSyncExternalStore(noUpdates, currentYear, () => __BUILD_YEAR__);

const Footer = () => (
  <footer className="site-footer">
    <div className="container">
      <div className="footer-grid">
        <div>
          <Crest className="footer-crest" />
          <h2>{SITE_NAME}</h2>
          <p className="footer-tagline">
            A full-service law firm advising companies, founders, institutions and families.
          </p>
        </div>
        <nav className="footer-links" aria-label="Footer">
          <h3>Navigate</h3>
          <ul>
            {footerLinks.map((link) => (
              <li key={link.to}>
                <Link className="footer-link" to={link.to}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="footer-contact">
          <h3>Connect</h3>
          <a href={`mailto:${CONTACT_EMAIL}`} className="footer-link">
            {CONTACT_EMAIL}
          </a>
          <p>Hyderabad, Telangana, India</p>
        </div>
      </div>
      <div className="footer-meta">
        <span>© <Year /> Moderna Themis Juris OPC.</span>
        <ul className="footer-legal">
          {legalLinks.map((link) => (
            <li key={link.to}>
              <Link className="footer-link" to={link.to}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <p className="footer-wordmark" aria-hidden="true">
        {SITE_NAME}
      </p>
    </div>
  </footer>
);

export default Footer;
