import PageHeader from '../components/PageHeader';
import SEO from '../components/SEO';
import { privacy, terms } from '../content/legal';

const PrivacyTermsPage = () => (
  <>
    <SEO
      title="Privacy Policy & Terms of Use"
      description="How Moderna Themis Juris handles personal data, and the terms on which this website is provided."
    />
    <section className="section">
      <PageHeader eyebrow="Legal" title="Privacy Policy & Terms of Use" />
      <div className="split">
        <div className="glass-card list-card">
          <h2>Privacy</h2>
          <ul className="card-list">
            {privacy.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="glass-card list-card">
          <h2>Terms of use</h2>
          <ul className="card-list">
            {terms.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  </>
);

export default PrivacyTermsPage;
