import { useState } from 'react';
import Ledger from '../components/Ledger';
import LedgerSection from '../components/LedgerSection';
import PageHeader from '../components/PageHeader';
import Quote from '../components/Quote';
import SEO from '../components/SEO';
import { careers } from '../content/careers';
import { CONTACT_EMAIL } from '../content/site';
import { pageData } from '../content/structuredData';

const CareersPage = () => {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const { featured } = careers;

  return (
    <>
      <SEO
        title="Legal Careers in Hyderabad"
        description="Join a practice that blends rigorous legal research with decisive execution. Current openings at Moderna Themis Juris, Hyderabad."
        structuredData={pageData('Careers', '/careers')}
      />
      <section className="section">
        <div className="container">
          <PageHeader title={careers.title}>
            <p>
              {careers.intro} To apply, email your CV to{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className="primary-link">
                {CONTACT_EMAIL}
              </a>{' '}
              with the role in the subject line.
            </p>
          </PageHeader>
          <article className="card career-card">
            <h2>{featured.title}</h2>
            <ul className="pill-row">
              {featured.facts.map((fact) => (
                <li key={fact} className="pill">
                  {fact}
                </li>
              ))}
            </ul>
            <p className="career-summary">{featured.summary}</p>
            <button
              type="button"
              className="primary-cta"
              aria-expanded={detailsOpen}
              aria-controls="career-details"
              onClick={() => setDetailsOpen((open) => !open)}
            >
              {detailsOpen ? 'Hide details' : 'View more'}
            </button>
            <div className="career-details" id="career-details" hidden={!detailsOpen}>
              <div>
                <h3>Roles &amp; Responsibilities</h3>
                <Ledger items={featured.responsibilities} compact />
              </div>
              <div>
                <h3>Prerequisites</h3>
                <Ledger items={featured.prerequisites} compact />
              </div>
            </div>
          </article>
        </div>
      </section>
      <LedgerSection title="Further openings" items={careers.openings} heading="h3" panel />
      <Quote {...careers.quote} />
    </>
  );
};

export default CareersPage;
