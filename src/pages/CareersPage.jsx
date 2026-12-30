import { useState } from 'react';
import FeatureGrid from '../components/FeatureGrid';
import PageHeader from '../components/PageHeader';
import Quote from '../components/Quote';
import SEO from '../components/SEO';
import { careers } from '../content/careers';
import { CONTACT_EMAIL } from '../content/site';

const CareersPage = () => {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const { featured } = careers;

  return (
    <>
      <SEO
        title="Careers"
        description="Join a practice that blends rigorous legal research with decisive execution. Current openings at Moderna Themis Juris, Hyderabad."
      />
      <section className="section">
        <PageHeader eyebrow="Careers" title={careers.title}>
          {careers.intro} To apply, email your CV to{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="primary-link">
            {CONTACT_EMAIL}
          </a>{' '}
          with the role in the subject line.
        </PageHeader>
        <article className="glass-card career-card">
          <h2 className="career-title">{featured.title}</h2>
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
            <div className="career-subcard">
              <h3>Roles &amp; Responsibilities</h3>
              <ul className="card-list">
                {featured.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="career-subcard">
              <h3>Prerequisites</h3>
              <ul className="card-list">
                {featured.prerequisites.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      </section>
      <section className="section">
        <div className="section-heading">
          <h2>Further openings</h2>
        </div>
        <FeatureGrid items={careers.openings} />
      </section>
      <Quote {...careers.quote} />
    </>
  );
};

export default CareersPage;
