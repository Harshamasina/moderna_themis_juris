import ContactPrompt from '../components/ContactPrompt';
import FounderProfile from '../components/FounderProfile';
import LedgerSection from '../components/LedgerSection';
import PageHeader from '../components/PageHeader';
import Quote from '../components/Quote';
import SEO from '../components/SEO';
import { founder } from '../content/founder';

const FounderPage = () => (
  <>
    <SEO
      title="Founder & Leadership"
      description="Mahesh Kandula, founder of Moderna Themis Juris: scientist, inventor and advocate."
    />
    <section className="section">
      <div className="container">
        <PageHeader eyebrow="Founder & Leadership" title={founder.title} />
        <a
          className="founder-link"
          href="https://maheshkandula.com/"
          target="_blank"
          rel="noreferrer"
        >
          <FounderProfile />
        </a>
      </div>
    </section>
    <Quote {...founder.quote} />
    <LedgerSection title="Qualifications" items={founder.qualifications} panel />
    <LedgerSection title="Record and recognition" items={founder.record} />
    <section className="section">
      <div className="container">
        <div className="card vault-launch-card">
          <p className="eyebrow">Design Your Invention</p>
          <h2>DesignYourInvention: Secure IP Management for Pharma and Biotech</h2>
          <p>
            Manage patent families, key deadlines, and compliance-ready records in one trusted workspace. The
            platform is currently in active development, and registered users will be notified at launch.
          </p>
          {/* <div className="vault-launch-actions">
            <a
              className="primary-cta vault-launch-cta"
              href="https://vault.modernathemisjuris.com/"
              target="_blank"
              rel="noreferrer"
            >
              Visit IPM Studio
            </a>
          </div> */}
        </div>
      </div>
    </section>
    <ContactPrompt />
  </>
);

export default FounderPage;
