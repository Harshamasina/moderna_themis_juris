import ContactPrompt from '../components/ContactPrompt';
import FounderProfile from '../components/FounderProfile';
import InventionCard from '../components/InventionCard';
import LedgerSection from '../components/LedgerSection';
import PageHeader from '../components/PageHeader';
import Quote from '../components/Quote';
import SEO from '../components/SEO';
import { founder } from '../content/founder';
import { founderData } from '../content/structuredData';

const FounderPage = () => (
  <>
    <SEO
      title="Mahesh Kandula, Founder"
      description="Mahesh Kandula, founder of Moderna Themis Juris: scientist, advocate and sole inventor of more than one hundred novel drug molecules."
      structuredData={founderData}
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
