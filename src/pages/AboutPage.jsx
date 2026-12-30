import ContactPrompt from '../components/ContactPrompt';
import FeatureGrid from '../components/FeatureGrid';
import PageHeader from '../components/PageHeader';
import Quote from '../components/Quote';
import SectionHeader from '../components/SectionHeader';
import SEO from '../components/SEO';
import { about } from '../content/about';
import { pageData } from '../content/structuredData';

const AboutPage = () => (
  <>
    <SEO
      title="About the Firm"
      description="Moderna Themis Juris began as a legal research practice for India’s most regulated industries and is now a full-service law firm."
      structuredData={pageData('About the Firm', '/about')}
    />
    <section className="section">
      <div className="container">
        <PageHeader title={about.title} accent={about.accent}>
          <p>{about.body}</p>
        </PageHeader>
      </div>
    </section>
    <Quote {...about.quote} />
    <section className="section section-panel">
      <div className="container">
        <SectionHeader title="Our principles" />
        <FeatureGrid items={about.principles} />
      </div>
    </section>
    <ContactPrompt />
  </>
);

export default AboutPage;
