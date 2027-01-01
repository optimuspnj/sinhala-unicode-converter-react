import { BrowserRouter, Routes, Route } from 'react-router-dom';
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

function App() {
  return (
    <BrowserRouter basename={basename}>
      <NavComponent/>
        <Routes>
          <Route exact path="/" element={<Home />} />
          <Route exact path="about" element={<About />} />
          <Route exact path="ucsc" element={<SinglishUnicodeUcsc />} />
          <Route exact path="helakuru" element={<SinglishUnicodeHelakuru />} />
          <Route exact path="toabhaya" element={<UnicodeFmabhaya />} />
          <Route exact path="tounicode" element={<FmabhayaUnicode />} />
          <Route path="*" element={<ErrorPage />} />
        </Routes>
      <NavFooter/>
    </BrowserRouter>
  );
}

export default App;
