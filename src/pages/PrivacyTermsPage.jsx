import LedgerSection from '../components/LedgerSection';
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
      <div className="container">
        <PageHeader eyebrow="Legal" title="Privacy Policy & Terms of Use" />
      </div>
    </section>
    <LedgerSection title="Privacy" items={privacy} panel />
    <LedgerSection title="Terms of use" items={terms} />
  </>
);

export default PrivacyTermsPage;
