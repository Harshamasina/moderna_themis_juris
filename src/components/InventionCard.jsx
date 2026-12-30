import { FiArrowUpRight } from 'react-icons/fi';
import { invention } from '../content/invention';
import Ledger from './Ledger';
import Title from './Title';

const InventionCard = ({ detailed = false }) => (
  <section className="section invention">
    <div className="container" data-reveal>
      <div className={`card invention-card ${detailed ? 'invention-card-detailed' : ''}`}>
        <div>
          <h2>
            <Title text={invention.title} accent={invention.accent} />
          </h2>
          <p>{invention.summary}</p>
          <a
            className="primary-cta invention-link"
            href={invention.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit Design Your Invention
            <FiArrowUpRight aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
        {detailed && <Ledger items={invention.features} heading="h3" />}
      </div>
    </div>
  </section>
);

export default InventionCard;
