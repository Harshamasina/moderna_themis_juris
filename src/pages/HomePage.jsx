import ContactSection from '../components/ContactSection';
import FeatureGrid from '../components/FeatureGrid';
import FounderSection from '../components/FounderSection';
import HeroSection from '../components/HeroSection';
import Maxim from '../components/Maxim';
import Quote from '../components/Quote';
import SectorsSection from '../components/SectorsSection';
import SEO from '../components/SEO';
import { home } from '../content/home';

const HomePage = () => (
  <>
    <SEO
      title="Moderna Themis Juris | Full-Service Law Firm, Hyderabad"
      description="Full-service law firm in Hyderabad: company law, M&A, intellectual property, tax, civil litigation, property, succession, banking, healthcare and food law."
    />
    <HeroSection />
    <Quote {...home.quote} />
    <section className="section">
      <div className="section-heading">
        <h2>Why Moderna Themis Juris</h2>
      </div>
      <FeatureGrid items={home.why} />
    </section>
    <FounderSection />
    <section className="section">
      <div className="section-heading">
        <h2>How we work</h2>
      </div>
      <FeatureGrid items={home.process} numbered />
    </section>
    <SectorsSection />
    <Maxim {...home.maxim} />
    <ContactSection />
  </>
);

export default HomePage;
