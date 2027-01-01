import Navbar from 'react-bootstrap/Navbar';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { Link } from 'react-router-dom';

function NavComponent() {
    return (
      <div className="NavComponent">
        <Navbar className="mb-2" collapseOnSelect expand="lg" bg="dark" variant="dark">
            <Container fluid>
                <Navbar.Brand as={Link} to="/">sinhala.prabhashlk.com</Navbar.Brand>
                <Navbar.Toggle aria-controls="responsive-navbar-nav" />
                <Navbar.Collapse id="responsive-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link as={Link} to="/">Home</Nav.Link>
                        <NavDropdown title="Singlish to Unicode" id="navbarScrollingDropdown">
                        <NavDropdown.Item as={Link} to="/ucsc">SinGlish [UCSC] Scheme</NavDropdown.Item>
                        <NavDropdown.Item as={Link} to="/helakuru">SinGlish Phonetic [Helakuru] Scheme</NavDropdown.Item>
                    </NavDropdown>
                    <NavDropdown title="Wijesekara Layout to Unicode" id="navbarScrollingDropdown">
                        <NavDropdown.Item as={Link} to="/toabhaya">Unicode to FMAbhaya</NavDropdown.Item>
                        <NavDropdown.Item as={Link} to="/tounicode">FMAbhaya to Unicode</NavDropdown.Item>
                    </NavDropdown>
                    <Nav.Link as={Link} to="/about">About</Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
      </div>
    );
  }
  
  export default NavComponent;
