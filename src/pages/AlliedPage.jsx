import ContactPrompt from '../components/ContactPrompt';
import FeatureGrid from '../components/FeatureGrid';
import PageHeader from '../components/PageHeader';
import Quote from '../components/Quote';
import SEO from '../components/SEO';
import { allied } from '../content/allied';
import { PRACTICES_PATH } from '../content/site';

const AlliedPage = () => (
  <>
    <SEO
      title="Allied Capabilities"
      description="Arbitration and mediation, data protection, cyber matters, employment, family law and economic offences at Moderna Themis Juris."
    />
    <section className="section">
      <PageHeader eyebrow="Practice Areas" eyebrowTo={PRACTICES_PATH} title="Allied Capabilities">
        {allied.intro}
      </PageHeader>
      <FeatureGrid items={allied.items} heading="h2" />
    </section>
    <Quote {...allied.quote} />
    <ContactPrompt />
  </>
);

export default AlliedPage;
