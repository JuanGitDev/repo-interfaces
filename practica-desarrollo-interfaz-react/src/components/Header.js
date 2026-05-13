import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';

/**
 * Componente Header: Barra de navegación responsiva.
 * Incluye un logo personalizado basado en el diseño de la CIFP La Laboral.
 */
const Header = () => {
  return (
    <Navbar bg="white" expand="lg" className="py-3 shadow-sm sticky-top">
      <Container>
        {/* Logo Circular Personalizado */}
        <Navbar.Brand href="#home" className="d-flex align-items-center">
          <div style={{
            width: '70px',
            height: '70px',
            borderRadius: '50%',
            background: 'linear-gradient(45deg, #000, #333)',
            color: 'white',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            fontSize: '9px',
            fontWeight: 'bold',
            textAlign: 'center',
            border: '3px solid #ffcc00',
            boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
          }}>
            <span style={{ color: '#ffcc00', fontSize: '10px' }}>CIFP</span>
            <span>LA LABORAL</span>
          </div>
        </Navbar.Brand>

        {/* Botón de hamburguesa para móviles */}
        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        {/* Enlaces de navegación */}
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto gap-3 text-center">
            <Nav.Link href="#inicio" className="fw-bold text-dark border-bottom border-primary">INICIO</Nav.Link>
            <Nav.Link href="#laboral" className="text-secondary fw-semibold">LA LABORAL</Nav.Link>
            <Nav.Link href="#secretaria" className="text-secondary fw-semibold">SECRETARÍA</Nav.Link>
            <Nav.Link href="#familias" className="text-secondary fw-semibold">FAMILIAS PROFESIONALES</Nav.Link>
            <Nav.Link href="#contacto" className="text-secondary fw-semibold">CONTACTO</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
