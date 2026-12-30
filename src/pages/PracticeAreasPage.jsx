import { FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import ContactPrompt from '../components/ContactPrompt';
import Maxim from '../components/Maxim';
import PageHeader from '../components/PageHeader';
import Quote from '../components/Quote';
import SEO from '../components/SEO';
import { practiceIndex } from '../content/practiceIndex';
import { practices } from '../content/practices';
import { practicePath } from '../content/site';

const PracticeAreasPage = () => (
  <>
    <SEO
      title="Practice Areas"
      description="Twelve practices, one method: full-spectrum counsel for enterprises, founders, institutions and families."
    />
    <section className="section">
      <div className="container">
        <PageHeader eyebrow="Practice Areas" title={practiceIndex.title}>
          <p>{practiceIndex.body}</p>
        </PageHeader>
        <ul className="practice-grid">
          {practices.map(({ slug, title, summary }) => (
            <li key={slug} className="card practice-card">
              <h2 className="card-title">
                <Link to={practicePath(slug)}>{title}</Link>
              </h2>
              <p>{summary}</p>
              <FiArrowRight className="practice-arrow" aria-hidden="true" />
            </li>
          ))}
        </ul>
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
