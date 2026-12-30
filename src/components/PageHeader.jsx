import { Link } from 'react-router-dom';
import Title from './Title';

// Titles longer than this take the full width, with the introduction beneath.
const LONG_TITLE = 50;

const layoutFor = (title, children) => {
  if (!children) return '';
  return title.length > LONG_TITLE ? 'page-header-long' : 'page-header-split';
};

const PageHeader = ({ eyebrow, eyebrowTo, title, lede, children }) => (
  <header className={`page-header ${layoutFor(title, children)}`}>
    <div>
      {eyebrowTo ? (
        <Link className="eyebrow" to={eyebrowTo}>
          {eyebrow}
        </Link>
      ) : (
        <p className="eyebrow">{eyebrow}</p>
      )}
      <h1>
        <Title text={title} />
      </h1>
      {lede && <p className="lede">{lede}</p>}
    </div>
    {children && <div className="page-intro">{children}</div>}
  </header>
);

export default PageHeader;
