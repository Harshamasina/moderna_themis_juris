import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import SEO from '../components/SEO';
import { PRACTICES_PATH } from '../content/site';

const NotFoundPage = () => (
  <section className="section">
    <SEO title="Page not found" description="This page could not be found." noindex />
    <div className="container">
      <PageHeader
        eyebrow="Error 404"
        title="Page not found"
        lede="The address may be mistyped, or the page may have moved."
      />
      <div className="cta-row">
        <Link className="primary-cta" to="/">
          Go to the home page
        </Link>
        <Link className="ghost-cta" to={PRACTICES_PATH}>
          Explore Practice Areas
        </Link>
      </div>
    </div>
  </section>
);

export default NotFoundPage;
