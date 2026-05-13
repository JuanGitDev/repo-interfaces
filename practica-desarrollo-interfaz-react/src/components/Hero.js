import React, { useState } from 'react';
import { Row, Col, Button, Badge } from 'react-bootstrap';

/**
 * Componente Hero: Sección principal con información destacada.
 * Se adapta a 2 columnas en pantallas grandes y se apila en pantallas pequeñas.
 */
const Hero = () => {
  // Funcionalidad extendida: Contador de "Me gusta" o interés
  const [likes, setLikes] = useState(0);

  return (
    <div className="hero-section overflow-hidden">
      <Row className="g-0">
        {/* Columna de Texto (Azul) */}
        <Col lg={6} md={12} className="d-flex align-items-center justify-content-center text-white p-5" 
             style={{ backgroundColor: '#008cff', minHeight: '500px' }}>
          <div className="text-center animate__animated animate__fadeInLeft" style={{ maxWidth: '550px' }}>
            <h1 className="display-4 fw-bold mb-4">CIFP LA LABORAL</h1>
            
            {/* Línea decorativa superior */}
            <div className="bg-white mx-auto mb-4" style={{ width: '150px', height: '2px', opacity: 0.8 }}></div>
            
            <p className="fs-5 lh-lg mb-4">
              A través de esta página web esperamos informarte de cualquier actividad relacionada con nuestro centro.
              Esperamos que te resulte de utilidad y no dudes en consultarnos cualquier duda que puedas tener.
            </p>
            
            {/* Línea decorativa inferior */}
            <div className="bg-white mx-auto mb-5" style={{ width: '150px', height: '2px', opacity: 0.8 }}></div>

            {/* Interacción: Botón con estado */}
            <div className="d-flex flex-column align-items-center gap-3">
              <Button 
                variant="outline-light" 
                size="lg" 
                className="px-4 py-2 rounded-pill fw-bold"
                onClick={() => setLikes(likes + 1)}
              >
                👍 Mostrar Interés
              </Button>
              <Badge bg="warning" text="dark" className="p-2 fs-6">
                {likes} Personas interesadas hoy
              </Badge>
            </div>
          </div>
        </Col>

        {/* Columna de Imagen */}
        <Col lg={6} md={12} className="p-0" style={{ minHeight: '500px' }}>
          <div style={{ position: 'relative', height: '100%', width: '100%' }}>
            <img 
              src="https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80" 
              alt="Edificio CIFP La Laboral" 
              className="w-100 h-100" 
              style={{ objectFit: 'cover', display: 'block', minHeight: '500px' }}
            />
            {/* Overlay sutil para la imagen */}
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              background: 'linear-gradient(rgba(0,0,0,0.05), rgba(0,0,0,0.2))'
            }}></div>
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default Hero;
