import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import CandidatesPage from './pages/CandidatesPage';
import PollsPage from './pages/PollsPage';
import ResultsPage from './pages/ResultsPage';
import VoterGuidePage from './pages/VoterGuidePage';
import FAQPage from './pages/FAQPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="candidates" element={<CandidatesPage />} />
          <Route path="polls" element={<PollsPage />} />
          <Route path="results" element={<ResultsPage />} />
          <Route path="voter-guide" element={<VoterGuidePage />} />
          <Route path="faq" element={<FAQPage />} />
          <Route path="contact" element={<ContactPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}