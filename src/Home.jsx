import Container from 'react-bootstrap/Container';
import SelectionDeck from './components/SelectionDeck';

function Home() {
  return (
      <div className="Home">
          <Container fluid>
            <h1 className="text-center">Sinhala Unicode Real-Time Translators</h1>
		        <h1 className="text-center">සිංහල යුනිකේත එසැණ පරිවර්ථක</h1>
            <SelectionDeck/>
          </Container>
      </div>
  );
}

export default Home;
