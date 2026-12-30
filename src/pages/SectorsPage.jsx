import ContactPrompt from '../components/ContactPrompt';
import PageHeader from '../components/PageHeader';
import SEO from '../components/SEO';
import { sectors } from '../content/sectors';

const SectorsPage = () => (
  <>
    <SEO
      title="Sectors We Serve"
      description="Sectors served by Moderna Themis Juris: pharma, hospitals, medical devices, food, technology, real estate, banking, startups, family offices and institutions."
    />
    <section className="section">
      <PageHeader eyebrow="Sectors" title="Sectors We Serve">
        {sectors.intro}
      </PageHeader>
      <ul className="feature-grid sector-grid">
        {sectors.items.map((item) => (
          <li key={item} className="glass-card">
            {item}
          </li>
        ))}
      </ul>
    </section>
    <ContactPrompt />
  </>
);

export default SectorsPage;
