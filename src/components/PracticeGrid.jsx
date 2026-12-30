import { FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { practicePath } from '../content/site';

const PracticeGrid = ({ items, heading = 'h2' }) => {
  const Heading = heading;
  return (
    <ul className="practice-grid">
      {items.map(({ slug, title, summary }) => (
        <li key={slug} className="card practice-card">
          <Heading className="card-title">
            <Link to={practicePath(slug)}>{title}</Link>
          </Heading>
          <p>{summary}</p>
          <FiArrowRight className="practice-arrow" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
};

export default PracticeGrid;
