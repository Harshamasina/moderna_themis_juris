import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Layout from './components/Layout';
import { practices } from './content/practices';
import { PRACTICES_PATH, practicePath } from './content/site';
import AboutPage from './pages/AboutPage';
import CareersPage from './pages/CareersPage';
import ContactPage from './pages/ContactPage';
import FounderPage from './pages/FounderPage';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import PendingPage from './pages/PendingPage';
import PracticeAreasPage from './pages/PracticeAreasPage';
import PracticePage from './pages/PracticePage';

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/founder" element={<FounderPage />} />
        <Route path="/our-approach" element={<PendingPage eyebrow="The Firm" title="Our Approach" />} />
        <Route path={PRACTICES_PATH} element={<PracticeAreasPage />} />
        {practices.map((practice) => (
          <Route
            key={practice.slug}
            path={practicePath(practice.slug)}
            element={<PracticePage practice={practice} />}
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
