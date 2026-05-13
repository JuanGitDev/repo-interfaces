import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

/**
 * EjemploGrid: Demuestra el sistema de rejilla (Grid) de Bootstrap.
 */
const EjemploGrid = () => {
  return (
    // mt-4: Margen superior de nivel 4
    <Container className="mt-4">
      {/* mb-4: Margen inferior de nivel 4 */}
      <h3 className="mb-4">Sistema de Rejilla Adaptativo (Ejercicios 4 y 5a)</h3>
      <Row>
        {[1, 2, 3, 4].map((num) => (
          // mb-4: Margen inferior de nivel 4 para separar las tarjetas en móvil
          <Col key={num} lg={3} md={6} xs={12} className="mb-4">
            {/* h-100: Altura al 100% para que todas las tarjetas midan lo mismo; shadow-sm: Sombra pequeña */}
            <Card className="h-100 shadow-sm">
              <Card.Img 
                variant="top" 
                src={`https://picsum.photos/id/${num + 20}/400/250`} 
                alt={`Imagen ${num}`}
                style={{ width: '100%', height: '180px', objectFit: 'cover' }}
              />
              <Card.Body>
                <Card.Title>Tarjeta {num}</Card.Title>
                <Card.Text>
                  Esta es la descripción de la columna {num}. Se adapta automáticamente al tamaño de la pantalla.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* my-5: Margen vertical (superior e inferior) de nivel 5 */}
      <hr className="my-5" />

      {/* mb-4: Margen inferior de nivel 4 */}
      <h3 className="mb-4">Ejercicio 5a: Rejilla de 6 Elementos (6 en LG, 3 en MD, 1 en XS)</h3>
      <Row>
        {[1, 2, 3, 4, 5, 6].map((num) => (
          // mb-3: Margen inferior de nivel 3
          <Col key={num} lg={2} md={4} xs={12} className="mb-3">
            {/* text-center: Texto centrado; p-2: Padding de nivel 2; border-primary: Borde de color azul primario */}
            <Card className="text-center p-2 border-primary">
              <Card.Body>
                {/* m-0: Elimina todos los márgenes del elemento */}
                <Card.Title className="m-0">Item {num}</Card.Title>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default EjemploGrid;
