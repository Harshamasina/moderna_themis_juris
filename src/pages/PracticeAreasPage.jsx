import ComplianceSection from '../components/ComplianceSection';
import EpidemiologySection from '../components/EpidemiologySection';
import ResearchSection from '../components/ResearchSection';
import SEO from '../components/SEO';

const PracticeAreasPage = () => (
  <>
    <SEO
      title="Practice Areas"
      description="Twelve practices, one method: full-spectrum counsel for enterprises, founders, institutions and families."
    />
    <ResearchSection />
    <ComplianceSection />
    <EpidemiologySection />
  </>
);

export default PracticeAreasPage;
