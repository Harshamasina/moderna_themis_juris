import { FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { founder } from '../content/founder';
import FounderProfile from './FounderProfile';
import SectionHeader from './SectionHeader';

const FounderSection = () => (
  <section id="founder" tabIndex={-1} className="section">
    <div className="container">
      <SectionHeader eyebrow="Founder &amp; Leadership" title={founder.title} />
      <FounderProfile>
        <Link className="ghost-cta" to="/founder">
          View full profile
          <FiArrowRight aria-hidden="true" />
        </Link>
      </FounderProfile>
    </div>
  </section>
);

export default FounderSection;
