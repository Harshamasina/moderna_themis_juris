import ContactSection from '../components/ContactSection';
import FeatureGrid from '../components/FeatureGrid';
import FounderSection from '../components/FounderSection';
import HeroSection from '../components/HeroSection';
import Maxim from '../components/Maxim';
import Quote from '../components/Quote';
import SectionHeader from '../components/SectionHeader';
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
    <Quote {...home.quote} featured />
    <section className="section">
      <div className="container">
        <SectionHeader title="Why Moderna Themis Juris" />
        <FeatureGrid items={home.why} />
      </div>
    </section>
    <FounderSection />
    <section className="section section-panel">
      <div className="container">
        <SectionHeader title="How we work" />
        <FeatureGrid items={home.process} numbered />
      </div>
    </section>
    <SectorsSection />
    <Maxim {...home.maxim} />
    <ContactSection />
  </>
);

export default HomePage;
