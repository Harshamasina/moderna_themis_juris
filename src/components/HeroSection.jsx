import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';
import { home } from '../content/home';
import { PRACTICES_PATH } from '../content/site';

const HeroSection = () => (
  <section className="hero">
    <div className="hero-pane glass-panel">
      <div className="hero-grid">
        <div className="hero-copy">
          <h1>Moderna Themis Juris</h1>
          <span className="hero-accent" lang="la">
            Jus Lex Quaestio
          </span>
          <p>{home.intro}</p>
          <div className="hero-actions">
            <Link className="primary-cta" to={PRACTICES_PATH}>
              Explore Practice Areas
            </Link>
            <Link className="ghost-cta" to="/contact">
              Share Your Matter
            </Link>
          </div>
        </div>
        <div className="hero-visual glass-panel">
          <img src={logo} alt="Moderna Themis Juris crest" className="hero-logo" />
        </div>
      </div>
      <ul className="hero-highlights">
        {home.highlights.map((item) => (
          <li key={item} className="pill">
            {item}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default HeroSection;
