import { FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import ContactPrompt from '../components/ContactPrompt';
import Maxim from '../components/Maxim';
import PageHeader from '../components/PageHeader';
import PracticeGrid from '../components/PracticeGrid';
import Quote from '../components/Quote';
import SEO from '../components/SEO';
import { practiceIndex } from '../content/practiceIndex';
import { practices } from '../content/practices';
import { PRACTICES_PATH } from '../content/site';
import { pageData } from '../content/structuredData';

const PracticeAreasPage = () => (
  <>
    <SEO
      title="Legal Practice Areas in Hyderabad"
      description="Twelve practices, one method: company law, M&A, intellectual property, contracts, litigation, property, succession, banking, tax, healthcare and food law."
      structuredData={pageData('Practice Areas', PRACTICES_PATH)}
    />
    <section className="section">
      <div className="container">
        <PageHeader title={practiceIndex.title}>
          <p>{practiceIndex.body}</p>
        </PageHeader>
        <PracticeGrid items={practices} />
        <div className="cta-row">
          <Link className="ghost-cta" to="/allied-capabilities">
            Allied Capabilities
            <FiArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
    <Quote {...practiceIndex.quote} />
    <Maxim {...practiceIndex.maxim} />
    <ContactPrompt />
  </>
);

export default PracticeAreasPage;
