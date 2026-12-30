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
      <PageHeader eyebrow="Practice Areas" title={practiceIndex.title}>
        {practiceIndex.body}
      </PageHeader>
      <ul className="practice-grid">
        {practices.map(({ slug, title, summary }) => (
          <li key={slug} className="glass-card card-top practice-card">
            <h2 className="card-title">
              <Link to={practicePath(slug)}>{title}</Link>
            </h2>
            <p>{summary}</p>
            <FiArrowRight className="practice-arrow" aria-hidden="true" />
          </li>
        ))}
      </ul>
      <div className="notice-actions practice-more">
        <Link className="primary-cta" to="/allied-capabilities">
          Allied Capabilities
        </Link>
      </div>
    </section>
    <Quote {...practiceIndex.quote} />
    <Maxim {...practiceIndex.maxim} />
    <ContactPrompt />
  </>
);

export default PracticeAreasPage;
