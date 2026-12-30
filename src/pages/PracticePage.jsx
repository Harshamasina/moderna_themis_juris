import ContactPrompt from '../components/ContactPrompt';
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
        <PageHeader eyebrow="Practice Areas" eyebrowTo={PRACTICES_PATH} title={title}>
          {tagline}
        </PageHeader>
        <div className="glass-card prose-card">
          <p>{body}</p>
        </div>
      </section>
      <Quote {...quote} />
      <section className="section">
        <div className="section-heading">
          <h2>What we do</h2>
        </div>
        <div className="glass-card">
          <ul className="card-list card-list-columns">
            {services.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>
        </div>
      </section>
      {secondQuote && <Quote {...secondQuote} />}
      {maxim && <Maxim {...maxim} />}
      <p className="closing-line">{closing}</p>
      <ContactPrompt />
    </>
  );
};

export default PracticePage;
