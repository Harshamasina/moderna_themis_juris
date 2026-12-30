import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import SEO from '../components/SEO';

// Stand-in for routes whose content has not been built yet.
const PendingPage = ({ eyebrow, title, tagline }) => (
  <section className="section">
    <SEO title={title} description={tagline ?? title} noindex />
    <PageHeader eyebrow={eyebrow} title={title}>
      {tagline}
    </PageHeader>
    <div className="glass-card notice-card">
      <p>This page is being prepared.</p>
      <Link className="primary-cta" to="/contact">
        Contact the firm
      </Link>
    </div>
  </section>
);

export default PendingPage;
