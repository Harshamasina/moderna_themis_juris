import ContactPrompt from '../components/ContactPrompt';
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
      <PageHeader eyebrow="Founder & Leadership" title={founder.title} />
      <a
        className="glass-panel founder-shell founder-link"
        href="https://maheshkandula.com/"
        target="_blank"
        rel="noreferrer"
      >
        <div className="founder-grid">
          <div className="founder-portrait">
            <div className="portrait-frame">
              <img
                src="https://maheshkandula.com/mahesh_pic.png"
                alt="Portrait of Mahesh Kandula"
                className="founder-photo"
              />
            </div>
            <div className="founder-meta">
              <p className="founder-name">Mahesh Kandula</p>
              <span>Founder</span>
            </div>
          </div>
          <div className="founder-copy">
            <p>{founder.body}</p>
          </div>
        </div>
      </a>
    </section>
    <Quote {...founder.quote} />
    <section className="section split">
      <div className="glass-card list-card">
        <h2>Qualifications</h2>
        <ul className="card-list">
          {founder.qualifications.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <div className="glass-card list-card">
        <h2>Record and recognition</h2>
        <ul className="card-list">
          {founder.record.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
    <section className="section glass-panel founder-shell vault-launch-card">
      <div className="vault-launch-chip">Design Your Invention</div>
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
    </section>
    <ContactPrompt />
  </>
);

export default FounderPage;
