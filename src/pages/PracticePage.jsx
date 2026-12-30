import ContactPrompt from '../components/ContactPrompt';
import InventionCard from '../components/InventionCard';
import LedgerSection from '../components/LedgerSection';
import Maxim from '../components/Maxim';
import PageHeader from '../components/PageHeader';
import PracticeGrid from '../components/PracticeGrid';
import Quote from '../components/Quote';
import SectionHeader from '../components/SectionHeader';
import SEO from '../components/SEO';
import { relatedPractices } from '../content/practices';
import { practiceData } from '../content/structuredData';

const PracticePage = ({ practice }) => {
  const { title, tagline, quote, body, services, secondQuote, maxim, closing, showInvention, seo } =
    practice;

  return (
    <>
      <SEO
        title={seo.title}
        description={seo.description}
        structuredData={practiceData(practice)}
      />
      <section className="section">
        <div className="container">
          <PageHeader title={title} lede={tagline}>
            <p>{body}</p>
          </PageHeader>
        </div>
      </section>
      <Quote {...quote} />
      <LedgerSection title="What we do" items={services} numbered panel />
      {showInvention && <InventionCard detailed />}
      {secondQuote && <Quote {...secondQuote} />}
      {maxim && <Maxim {...maxim} />}
      <p className="closing-line">{closing}</p>
      <section className="section related-practices">
        <div className="container">
          <SectionHeader title="Related practices" />
          <PracticeGrid items={relatedPractices(practice)} heading="h3" />
        </div>
      </section>
      <ContactPrompt />
    </>
  );
};

export default PracticePage;
