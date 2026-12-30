import { Link } from 'react-router-dom';
import { founder } from '../content/founder';
import FounderProfile from './FounderProfile';

const FounderSection = () => (
  <section id="founder" tabIndex={-1} className="section">
    <div className="section-heading">
      <div className="eyebrow">Founder &amp; Leadership</div>
      <h2>{founder.title}</h2>
    </div>
    <div className="glass-panel founder-shell">
      <FounderProfile>
        <Link className="primary-cta founder-cta" to="/founder">
          View full profile
        </Link>
      </FounderProfile>
    </div>
  </section>
);

export default FounderSection;
