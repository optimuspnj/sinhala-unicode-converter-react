import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

function NavFooter() {

  const year = new Date().getFullYear();

  return (
    <Container fluid>
    <Row>
      <Col className="bg-dark text-center text-white">&copy; sinhala.prabhashlk.com<br/>All Rights Reserved (2019 - { year })</Col>
    </Row>
  </Container>
  );
}

export default NavFooter;
