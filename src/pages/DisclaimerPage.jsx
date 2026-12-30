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
      <div className="container">
        <PageHeader eyebrow="Legal" title="Disclaimer">
          {disclaimer.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {declined && (
            <div className="cta-row">
              <button type="button" className="primary-cta" onClick={onAgree}>
                I agree
              </button>
            </div>
          )}
        </PageHeader>
      </div>
    </section>
  );
};

export default DisclaimerPage;
