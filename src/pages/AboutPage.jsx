import ContactPrompt from '../components/ContactPrompt';
import FeatureGrid from '../components/FeatureGrid';
import PageHeader from '../components/PageHeader';
import Quote from '../components/Quote';
import SEO from '../components/SEO';
import { about } from '../content/about';

const AboutPage = () => (
  <>
    <SEO
      title="About the Firm"
      description="Moderna Themis Juris began as a legal research practice for India’s most regulated industries and is now a full-service law firm."
    />
    <section className="section">
      <PageHeader eyebrow="About the Firm" title={about.title} />
      <div className="glass-card prose-card">
        <p>{about.body}</p>
      </div>
    </section>
    <Quote {...about.quote} />
    <section className="section">
      <div className="section-heading">
        <h2>Our principles</h2>
      </div>
      <FeatureGrid items={about.principles} />
    </section>
    <ContactPrompt />
  </>
);

export default AboutPage;
