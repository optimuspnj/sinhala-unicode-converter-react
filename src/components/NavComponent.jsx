import Navbar from 'react-bootstrap/Navbar';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { Link, useLocation } from 'react-router-dom';
import FlowLabel from './FlowLabel';
import { faRightLeft } from '@fortawesome/free-solid-svg-icons';

function NavComponent() {
  const { pathname } = useLocation();
  const current = pathname.replace(/\/+$/, '') || '/';
  const isSinglish = current === '/ucsc' || current === '/helakuru';
  const isFmabhaya = current === '/toabhaya' || current === '/tounicode';

  return (
    <Navbar
      collapseOnSelect
      expand="lg"
      bg="dark"
      variant="dark"
      sticky="top"
      className="app-navbar"
    >
      <Container fluid className="nav-container">
        <Navbar.Brand as={Link} to="/" className="navbar-brand">
          <span className="brand-mark" lang="si" aria-hidden="true">
            සි
          </span>
          <span className="brand-text">
            sinhala<span>.prabhashlk.com</span>
          </span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-navbar-nav" />
        <Navbar.Collapse id="main-navbar-nav">
          <Nav className="ms-auto align-items-lg-center">
            <Nav.Link
              as={Link}
              to="/"
              active={current === '/'}
              aria-current={current === '/' ? 'page' : undefined}
            >
              Home
            </Nav.Link>
            <NavDropdown
              title={<FlowLabel from="Singlish" to="Unicode" />}
              id="nav-singlish"
              active={isSinglish}
            >
              <NavDropdown.Item
                as={Link}
                to="/ucsc"
                active={current === '/ucsc'}
              >
                UCSC Scheme
              </NavDropdown.Item>
              <NavDropdown.Item
                as={Link}
                to="/helakuru"
                active={current === '/helakuru'}
              >
                Helakuru Phonetic Scheme
              </NavDropdown.Item>
            </NavDropdown>
            <NavDropdown
              title={
                <FlowLabel
                  from="FMAbhaya"
                  to="Unicode"
                  icon={faRightLeft}
                  connector="and"
                />
              }
              id="nav-fmabhaya"
              active={isFmabhaya}
            >
              <NavDropdown.Item
                as={Link}
                to="/toabhaya"
                active={current === '/toabhaya'}
              >
                <FlowLabel from="Unicode" to="FMAbhaya" />
              </NavDropdown.Item>
              <NavDropdown.Item
                as={Link}
                to="/tounicode"
                active={current === '/tounicode'}
              >
                <FlowLabel from="FMAbhaya" to="Unicode" />
              </NavDropdown.Item>
            </NavDropdown>
            <Nav.Link
              as={Link}
              to="/about"
              active={current === '/about'}
              aria-current={current === '/about' ? 'page' : undefined}
            >
              About
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavComponent;
