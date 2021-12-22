import { BrowserRouter, Routes, Route } from 'react-router-dom';
import About from './About';
import Home from './Home';
import SinglishUnicodeUcsc from './SinglishUnicodeUcsc';
import SinglishUnicodeHelakuru from './SinglishUnicodeHelakuru';
import UnicodeFmabhaya from './UnicodeFmabhaya';
import FmabhayaUnicode from './FmabhayaUnicode';
import NavComponent from './components/NavComponent';
import NavFooter from './components/NavFooter';

function App() {
  return (
    <BrowserRouter>
      <NavComponent/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="ucsc" element={<SinglishUnicodeUcsc />} />
          <Route path="helakuru" element={<SinglishUnicodeHelakuru />} />
          <Route path="toabhaya" element={<UnicodeFmabhaya />} />
          <Route path="tounicode" element={<FmabhayaUnicode />} />
        </Routes>
      <NavFooter/>
    </BrowserRouter>
  );
}

export default App;
