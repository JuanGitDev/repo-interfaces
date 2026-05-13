import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

/**
 * GridSection: Implementa las diferentes distribuciones de contenido (rejillas)
 * representadas en los diagramas de la práctica.
 */
const GridSection = () => {
  return (
    <Container fluid className="p-0">
      
      {/* SECCIÓN GRIS: Bloques Informativos (2x2 en grande, apilados en pequeño) */}
      <section>
        <Row className="g-0">
          <Col md={6} xs={12} className="p-5 border-bottom border-end d-flex flex-column justify-content-center align-items-center bg-light text-center" style={{ minHeight: '300px' }}>
             <h3 className="fw-bold text-primary">SECRETARÍA VIRTUAL</h3>
             <p className="text-muted">Accede a todos los trámites administrativos de forma online.</p>
          </Col>
          <Col md={6} xs={12} className="p-5 border-bottom d-flex flex-column justify-content-center align-items-center bg-light text-center" style={{ minHeight: '300px' }}>
             <h3 className="fw-bold text-primary">BECAS Y AYUDAS</h3>
             <p className="text-muted">Consulta las convocatorias vigentes para el presente curso escolar.</p>
          </Col>
        </Row>
        <Row className="g-0">
          <Col md={6} xs={12} className="p-5 border-end d-flex flex-column justify-content-center align-items-center bg-light text-center" style={{ minHeight: '300px' }}>
             <h3 className="fw-bold text-primary">ERASMUS+</h3>
             <p className="text-muted">Proyectos de movilidad internacional para alumnos y profesores.</p>
          </Col>
          <Col md={6} xs={12} className="p-5 d-flex flex-column justify-content-center align-items-center bg-light text-center" style={{ minHeight: '300px' }}>
             <h3 className="fw-bold text-primary">OFERTA EDUCATIVA</h3>
             <p className="text-muted">Descubre nuestros ciclos formativos de grado medio y superior.</p>
          </Col>
        </Row>
      </section>

      {/* SEPARADOR AMARILLO (Diagrama) */}
      <div style={{ backgroundColor: '#ffcc00', padding: '20px' }} className="w-100 text-center fw-bold">
        INFORMACIÓN DESTACADA
      </div>

      {/* SECCIÓN NARANJA: Especialidades (3 cols en grande) */}
      <section>
        <Row className="g-0 text-white text-center">
          <Col lg={4} md={6} xs={12} className="p-5" style={{ backgroundColor: '#ff9966', minHeight: '250px' }}>
            <h4>MANTENIMIENTO</h4>
            <p>Sistemas de regulación y control automáticos.</p>
          </Col>
          <Col lg={4} md={6} xs={12} className="p-5" style={{ backgroundColor: '#ff8844', minHeight: '250px' }}>
            <h4>ELECTRICIDAD</h4>
            <p>Instalaciones eléctricas y automáticas.</p>
          </Col>
          <Col lg={4} md={12} xs={12} className="p-5" style={{ backgroundColor: '#ff9966', minHeight: '250px' }}>
            <h4>INFORMÁTICA</h4>
            <p>Desarrollo de aplicaciones web y multiplataforma.</p>
          </Col>
        </Row>
      </section>

      {/* SEPARADOR AMARILLO (Diagrama) */}
      <div style={{ backgroundColor: '#ffcc00', padding: '20px' }} className="w-100 text-center fw-bold">
        NUESTROS SERVICIOS
      </div>

      {/* SECCIÓN VERDE: Servicios Centrados (3 tarjetas con espacio) */}
      <section className="py-5" style={{ backgroundColor: '#fff' }}>
        <Container>
          <Row className="justify-content-center g-4">
            {[
              { title: "BIBLIOTECA", desc: "Espacio de estudio y préstamo de libros especializado." },
              { title: "COMEDOR", desc: "Servicio de restauración para alumnos y residentes." },
              { title: "RESIDENCIA", desc: "Alojamiento para alumnos de fuera de la localidad." }
            ].map((item, idx) => (
              <Col lg={3} md={6} xs={12} key={idx}>
                <Card className="h-100 border-0 shadow-lg text-center" style={{ backgroundColor: '#99cc99' }}>
                  <Card.Body className="p-4 d-flex flex-column justify-content-center">
                    <div className="bg-white rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center" style={{ width: '60px', height: '60px' }}>
                      <span className="fs-3">🎓</span>
                    </div>
                    <Card.Title className="fw-bold">{item.title}</Card.Title>
                    <Card.Text>{item.desc}</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* FOOTER (Secciones Azul y Amarilla del diagrama) */}
      <footer>
        <div style={{ backgroundColor: '#008cff', padding: '40px' }} className="w-100 text-white text-center">
          <Row className="justify-content-center">
            <Col md={6}>
              <h5>CIFP LA LABORAL</h5>
              <p className="small mb-0">Calle de la Laboral, s/n - La Laguna, Tenerife</p>
              <p className="small">Teléfono: 922 123 456 | Email: info@lalaboral.es</p>
            </Col>
          </Row>
        </div>
        <div style={{ backgroundColor: '#ffcc00', height: '40px' }} className="w-100 d-flex align-items-center justify-content-center small fw-bold">
          © 2026 - DISEÑO DESARROLLADO EN REACT JS PARA DIW
        </div>
      </footer>

    </Container>
  );
};

export default GridSection;
