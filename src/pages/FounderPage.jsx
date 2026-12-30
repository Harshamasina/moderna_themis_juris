import ContactPrompt from '../components/ContactPrompt';
import FounderProfile from '../components/FounderProfile';
import InventionCard from '../components/InventionCard';
import LedgerSection from '../components/LedgerSection';
import PageHeader from '../components/PageHeader';
import Quote from '../components/Quote';
import SEO from '../components/SEO';
import { founder } from '../content/founder';

const FounderPage = () => (
  <>
    <SEO
      title="Founder & Leadership"
      description="Mahesh Kandula, founder of Moderna Themis Juris: scientist, inventor and advocate."
    />
    <section className="section">
      <div className="container">
        <PageHeader title={founder.title} accent={founder.accent} />
        <a
          className="founder-link"
          href="https://maheshkandula.com/"
          target="_blank"
          rel="noreferrer"
        >
          <FounderProfile />
        </a>
      </div>
    </section>
    <Quote {...founder.quote} />
    <LedgerSection title="Qualifications" items={founder.qualifications} panel />
    <LedgerSection title="Record and recognition" items={founder.record} />
    <InventionCard />
    <ContactPrompt />
  </>
);

export default FounderPage;
