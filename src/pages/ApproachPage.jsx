import ContactPrompt from '../components/ContactPrompt';
import FeatureGrid from '../components/FeatureGrid';
import LedgerSection from '../components/LedgerSection';
import Maxim from '../components/Maxim';
import PageHeader from '../components/PageHeader';
import SEO from '../components/SEO';
import { approach } from '../content/approach';

const ApproachPage = () => (
  <>
    <SEO title="Our Approach" description={approach.intro} />
    <section className="section">
      <div className="container">
        <PageHeader eyebrow="The Firm" title="Our Approach" lede={approach.intro} />
        <FeatureGrid items={approach.steps} numbered heading="h2" />
      </div>
    </section>
    <LedgerSection title="What a client can expect" items={approach.expectations} panel />
    <Maxim {...approach.maxim} />
    <ContactPrompt />
  </>
);

export default ApproachPage;
