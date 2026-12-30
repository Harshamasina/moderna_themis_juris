import { approach } from '../content/approach';
import FeatureGrid from './FeatureGrid';
import Ledger from './Ledger';
import SectionHeader from './SectionHeader';

const ApproachSection = () => (
  <section id="approach" tabIndex={-1} className="section section-panel">
    <div className="container">
      <SectionHeader title="Our Approach">{approach.intro}</SectionHeader>
      <FeatureGrid items={approach.steps} numbered />
      <div className="aside-grid approach-expect">
        <h3 data-reveal>What a client can expect</h3>
        <Ledger items={approach.expectations} />
      </div>
    </div>
  </section>
);

export default ApproachSection;
