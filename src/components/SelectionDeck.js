import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import MenuCard from './MenuCard';

function SelectionDeck() {

  return (
    <Container fluid>
    <Row className="mb-3">
      <Col>
        <MenuCard head="Singlish to Unicode Converter" subhead="[SinGlish UCSC Scheme]" endes="Convert Sinhala sounds, written in SinGlish to Sinhala Unicode letters according to University of Colombo, School of computing translator's scheme." sindes="කොළඹ විශ්වවිද්‍යාලය මඟින් ලබාදෙන පරිවර්ථකයේ ආකාරයට සිංග්ලිෂ් වචන යුනිකේත ක්‍රමයට හැරවීම සඳහා." link="ucsc" />
      </Col>
      <Col>
      <MenuCard head="Singlish to Unicode Converter" subhead="[SinGlish Phonetic Helakuru Scheme]" endes="Convert Sinhala sounds, which are written in SinGlish to Sinhala Unicode letters according to Bhasha Lanka's Helakuru keyboard's scheme." sindes="භාෂා ලංකා ආයතනයේ හෙළකුරු යතුරු පුවරුවේ ආකාරයට සිංග්ලිෂ් වචන යුනිකේත ක්‍රමයට හැරවීම සඳහා." link="helakuru" />
      </Col>
    </Row>
    <Row className="mb-3">
        <Col>
        <MenuCard head="Unicode to FMAbhaya Converter" subhead="[Unicode to Wijesekara Scheme]" endes="Convert Sinhala Unicode letters to FMAbhaya format with Wijesekara Sinhala keyboard layout." sindes="යුනිකේත ක්‍රමයට ලියන ලද සිංහල අකුරු, විජේසේකර යතුරු පුවරුව අනුගමනය කරන, අභය අකුරු මෝස්තරයට හැරවීම සඳහා." link="toabhaya" />
        </Col>
        <Col>
        <MenuCard head="FMAbhaya to Unicode Converter" subhead="[Wijesekara to Unicode Scheme]" endes="Convert FMAbhaya format with Wijesekara keyboard layout Sinhala to Unicode format." sindes="විජේසේකර යතුරු පුවරුව භාවිතා කර, අභය අකුරු මෝස්තරයෙන් ලියන ලද සිංහල අකුරු සිංහල යුනිකේත බවට පරිවර්තනය." link="tounicode" />
        </Col>
    </Row>
  </Container>
  );
}

export default SelectionDeck;
