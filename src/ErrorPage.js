import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

function ErrorPage() {

  return (
    <div className="ErrorPage">
          <Container fluid>
            <Row>
              <Col className="text-center">
                <h1>Page Not Found</h1>
              </Col>  
            </Row>
          </Container>
      </div>
  );
}

export default ErrorPage;
