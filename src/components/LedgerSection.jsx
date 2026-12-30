import Ledger from './Ledger';

// The heading stays beside its rows on wide screens.
const LedgerSection = ({ title, panel = false, ...ledger }) => (
  <section className={`section ${panel ? 'section-panel' : ''}`}>
    <div className="container aside-grid">
      <h2 data-reveal>{title}</h2>
      <Ledger {...ledger} />
    </div>
  </section>
);

export default LedgerSection;
