import ContactPrompt from '../components/ContactPrompt';
import FeatureGrid from '../components/FeatureGrid';
import Maxim from '../components/Maxim';
import PageHeader from '../components/PageHeader';
import SEO from '../components/SEO';
import { approach } from '../content/approach';

const ApproachPage = () => (
  <>
    <SEO title="Our Approach" description={approach.intro} />
    <section className="section">
      <PageHeader eyebrow="The Firm" title="Our Approach">
        {approach.intro}
      </PageHeader>
      <FeatureGrid items={approach.steps} numbered heading="h2" />
    </section>
    <section className="section">
      <div className="section-heading">
        <h2>What a client can expect</h2>
      </div>
      <div className="glass-card">
        <ul className="card-list card-list-columns">
          {approach.expectations.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
    <Maxim {...approach.maxim} />
    <ContactPrompt />
  </>
);

export default ApproachPage;
