import { FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import themis from '../assets/themis-hero.webp';
import { home } from '../content/home';
import { CONTACT_PATH, PRACTICES_PATH, practicePath } from '../content/site';
import Crest from './Crest';

const HeroSection = () => (
  <section className="hero">
    <div className="container">
      <div className="hero-grid">
        <div className="hero-copy">
          <h1>
            Moderna <em>Themis Juris</em>
          </h1>
          <p className="lede" lang="la">
            Jus Lex Quaestio
          </p>
          <p>{home.intro}</p>
          <div className="cta-row">
            <Link className="primary-cta" to={PRACTICES_PATH}>
              Explore Practice Areas
              <FiArrowRight aria-hidden="true" />
            </Link>
            <Link className="ghost-cta" to={CONTACT_PATH}>
              Share Your Matter
            </Link>
          </div>
        </div>
        <div className="hero-visual">
          <div>
            <Crest full label="Moderna Themis Juris crest" />
            <img src={themis} alt="" width="600" height="338" fetchPriority="high" />
          </div>
        </div>
      </div>
      <ul className="hero-highlights">
        {home.highlights.map(({ label, slug }) => (
          <li key={slug}>
            <Link className="pill pill-link" to={practicePath(slug)}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default HeroSection;
