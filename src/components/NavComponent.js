import Navbar from 'react-bootstrap/Navbar';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import NavDropdown from 'react-bootstrap/NavDropdown';

function NavComponent() {
    return (
      <div className="NavComponent">
        <Navbar className="mb-2" collapseOnSelect expand="lg" bg="dark" variant="dark">
            <Container fluid>
                <Navbar.Brand href="/">SinhalaUnicode.TK</Navbar.Brand>
                <Navbar.Toggle aria-controls="responsive-navbar-nav" />
                <Navbar.Collapse id="responsive-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link href="/">Home</Nav.Link>
                        <NavDropdown title="Singlish to Unicode" id="navbarScrollingDropdown">
                        <NavDropdown.Item href="/ucsc">SinGlish [UCSC] Scheme</NavDropdown.Item>
                        <NavDropdown.Item href="/helakuru">SinGlish Phonetic [Helakuru] Scheme</NavDropdown.Item>
                    </NavDropdown>
                    <NavDropdown title="Wijesekara Layout to Unicode" id="navbarScrollingDropdown">
                        <NavDropdown.Item href="/toabhaya">Unicode to FMAbhaya</NavDropdown.Item>
                        <NavDropdown.Item href="/tounicode">FMAbhaya to Unicode</NavDropdown.Item>
                    </NavDropdown>
                    <Nav.Link href="/about">About</Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
      </div>
    );
  }
  
  export default NavComponent;