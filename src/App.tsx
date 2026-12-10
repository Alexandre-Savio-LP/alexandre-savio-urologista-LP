import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import AeoTopicPage from './pages/AeoTopicPage';
import CookieBanner from './components/CookieBanner';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/vasectomia-goiania" element={<AeoTopicPage slug="vasectomia-goiania" />} />
        <Route path="/calculo-renal-goiania" element={<AeoTopicPage slug="calculo-renal-goiania" />} />
        <Route path="/prostata-goiania" element={<AeoTopicPage slug="prostata-goiania" />} />
        <Route path="/urologista-unimed-goiania" element={<AeoTopicPage slug="urologista-unimed-goiania" />} />
        <Route path="/infeccao-urinaria-sintomas-goiania" element={<AeoTopicPage slug="infeccao-urinaria-sintomas-goiania" />} />
        <Route path="/privacidade" element={<Privacy />} />
        <Route path="/termos" element={<Terms />} />
      </Routes>
      <CookieBanner />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
