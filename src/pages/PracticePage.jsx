import ContactPrompt from '../components/ContactPrompt';
import LedgerSection from '../components/LedgerSection';
import Maxim from '../components/Maxim';
import PageHeader from '../components/PageHeader';
import Quote from '../components/Quote';
import SEO from '../components/SEO';
import { PRACTICES_PATH } from '../content/site';

const PracticePage = ({ practice }) => {
  const { title, tagline, quote, body, services, secondQuote, maxim, closing } = practice;

  return (
    <>
      <SEO
        title={title}
        description={`${title} at Moderna Themis Juris, Hyderabad. ${tagline}`}
      />
      <section className="section">
        <div className="container">
          <PageHeader
            eyebrow="Practice Areas"
            eyebrowTo={PRACTICES_PATH}
            title={title}
            lede={tagline}
          >
            <p>{body}</p>
          </PageHeader>
        </div>
      </section>
      <Quote {...quote} />
      <LedgerSection title="What we do" items={services} numbered panel />
      {secondQuote && <Quote {...secondQuote} />}
      {maxim && <Maxim {...maxim} />}
      <p className="closing-line">{closing}</p>
      <ContactPrompt />
    </>
  );
};

export default PracticePage;
