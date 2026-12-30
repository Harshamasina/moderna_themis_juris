import { useOutletContext } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import SEO from '../components/SEO';
import { disclaimer } from '../content/legal';

const DisclaimerPage = () => {
  const { declined, onAgree } = useOutletContext();

  return (
    <section className="section">
      <SEO
        title="Disclaimer"
        description="Disclaimer for the Moderna Themis Juris website, in line with the rules of the Bar Council of India."
      />
      <PageHeader eyebrow="Legal" title="Disclaimer" />
      <div className="glass-card prose-card">
        {disclaimer.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {declined && (
          <div className="disclaimer-actions">
            <button type="button" className="primary-cta" onClick={onAgree}>
              I agree
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default DisclaimerPage;
