import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Layout from './components/Layout';
import { practices } from './content/practices';
import { PRACTICES_PATH, practicePath } from './content/site';
import AboutPage from './pages/AboutPage';
import AlliedPage from './pages/AlliedPage';
import ApproachPage from './pages/ApproachPage';
import CareersPage from './pages/CareersPage';
import ContactPage from './pages/ContactPage';
import FounderPage from './pages/FounderPage';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import PendingPage from './pages/PendingPage';
import PracticeAreasPage from './pages/PracticeAreasPage';
import PracticePage from './pages/PracticePage';
import SectorsPage from './pages/SectorsPage';

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/founder" element={<FounderPage />} />
        <Route path="/our-approach" element={<ApproachPage />} />
        <Route path={PRACTICES_PATH} element={<PracticeAreasPage />} />
        {practices.map((practice) => (
          <Route
            key={practice.slug}
            path={practicePath(practice.slug)}
            element={<PracticePage practice={practice} />}
          />
        ))}
        <Route path="/allied-capabilities" element={<AlliedPage />} />
        <Route path="/sectors" element={<SectorsPage />} />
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
