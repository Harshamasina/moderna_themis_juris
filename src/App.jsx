import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Layout from './components/Layout';
import { PRACTICES_PATH, practicePath, practices } from './content/site';
import CareersPage from './pages/CareersPage';
import ContactPage from './pages/ContactPage';
import FounderPage from './pages/FounderPage';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import PendingPage from './pages/PendingPage';
import PracticeAreasPage from './pages/PracticeAreasPage';

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<PendingPage eyebrow="The Firm" title="About the Firm" />} />
        <Route path="/founder" element={<FounderPage />} />
        <Route path="/our-approach" element={<PendingPage eyebrow="The Firm" title="Our Approach" />} />
        <Route path={PRACTICES_PATH} element={<PracticeAreasPage />} />
        {practices.map(({ slug, title, tagline }) => (
          <Route
            key={slug}
            path={practicePath(slug)}
            element={<PendingPage eyebrow="Practice Area" title={title} tagline={tagline} />}
          />
        ))}
        <Route
          path="/allied-capabilities"
          element={<PendingPage eyebrow="Practice Areas" title="Allied Capabilities" />}
        />
        <Route path="/sectors" element={<PendingPage eyebrow="Sectors" title="Sectors We Serve" />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/disclaimer" element={<PendingPage eyebrow="Legal" title="Disclaimer" />} />
        <Route
          path="/privacy-terms"
          element={<PendingPage eyebrow="Legal" title="Privacy Policy & Terms of Use" />}
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  </BrowserRouter>
);

export default App;
