import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import About from './About';
import Home from './Home';
import SinglishUnicodeUcsc from './SinglishUnicodeUcsc';
import SinglishUnicodeHelakuru from './SinglishUnicodeHelakuru';
import UnicodeFmabhaya from './UnicodeFmabhaya';
import FmabhayaUnicode from './FmabhayaUnicode';
import NavComponent from './components/NavComponent';
import NavFooter from './components/NavFooter';
import ErrorPage from './ErrorPage';

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

const ROUTE_TITLES = {
  '/': 'Sinhala Unicode Converter',
  '/about': 'About',
  '/ucsc': 'Singlish to Unicode — UCSC Scheme',
  '/helakuru': 'Singlish to Unicode — Helakuru Scheme',
  '/toabhaya': 'Unicode to FMAbhaya',
  '/tounicode': 'FMAbhaya to Unicode',
};

function RouteEffects() {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalized = pathname.replace(/\/+$/, '') || '/';
    const pageTitle = ROUTE_TITLES[normalized] || 'Page Not Found';
    document.title = `${pageTitle} | sinhala.prabhashlk.com`;
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <BrowserRouter basename={basename}>
      <div className="app-shell">
        <RouteEffects />
        <NavComponent />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/ucsc" element={<SinglishUnicodeUcsc />} />
            <Route path="/helakuru" element={<SinglishUnicodeHelakuru />} />
            <Route path="/toabhaya" element={<UnicodeFmabhaya />} />
            <Route path="/tounicode" element={<FmabhayaUnicode />} />
            <Route path="*" element={<ErrorPage />} />
          </Routes>
        </main>
        <NavFooter />
      </div>
    </BrowserRouter>
  );
}

export default App;
