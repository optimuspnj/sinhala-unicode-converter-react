import SelectionDeck from './components/SelectionDeck';

function Home() {
  return (
    <div className="page-container home-page">
      <section className="hero">
        <span className="eyebrow">Real-time Sinhala transliteration</span>
        <h1>
          Sinhala Unicode <span className="accent">Real-Time Translators</span>
        </h1>
        <p className="hero-sinhala" lang="si">
          සිංහල යුනිකේත එසැණ පරිවර්ථක
        </p>
        <p className="hero-lead">
          Convert instantly between Singlish, Sinhala Unicode, and FMAbhaya
          legacy font encodings — right in your browser.
        </p>
      </section>
      <SelectionDeck />
    </div>
  );
}

export default Home;
