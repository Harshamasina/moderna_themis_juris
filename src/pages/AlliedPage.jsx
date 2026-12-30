import ContactPrompt from '../components/ContactPrompt';
import FeatureGrid from '../components/FeatureGrid';
import PageHeader from '../components/PageHeader';
import Quote from '../components/Quote';
import SEO from '../components/SEO';
import { allied } from '../content/allied';
import { pageData } from '../content/structuredData';

const AlliedPage = () => (
  <>
    <SEO
      title="Allied Capabilities"
      description="Arbitration and mediation, data protection, cyber matters, employment, family law and economic offences at Moderna Themis Juris."
      structuredData={pageData('Allied Capabilities', '/allied-capabilities')}
    />
    <section className="section">
      <div className="container">
        <PageHeader title="Allied Capabilities" lede={allied.intro} />
        <FeatureGrid items={allied.items} heading="h2" />
      </div>
    </section>
    <Quote {...allied.quote} />
    <ContactPrompt />
  </>
);

export default AlliedPage;
