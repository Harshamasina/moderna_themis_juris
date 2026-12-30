import { Link } from 'react-router-dom';

const PageHeader = ({ eyebrow, eyebrowTo, title, children }) => (
  <header className="section-heading page-header">
    {eyebrowTo ? (
      <Link className="eyebrow" to={eyebrowTo}>
        {eyebrow}
      </Link>
    ) : (
      <div className="eyebrow">{eyebrow}</div>
    )}
    <h1>{title}</h1>
    {children && <p className="section-subtitle">{children}</p>}
  </header>
);

export default PageHeader;
