import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

/**
 * ExtraGrid: Componente externo para el ejercicio adicional 5b.
 */
const ExtraGrid = () => {
  return (
    // mt-4: Margen superior de nivel 4; pb-5: Padding inferior de nivel 5
    <Container className="mt-4 pb-5">
      {/* mb-4: Margen inferior de nivel 4; text-success: Texto de color verde (éxito) */}
      <h3 className="mb-4 text-success">Ejercicio 5b: Rejilla desde Componente Externo</h3>
      <Row>
        {[1, 2, 3, 4, 5, 6].map((num) => (
          // mb-3: Margen inferior de nivel 3
          <Col key={num} lg={2} md={4} xs={12} className="mb-3">
            {/* shadow-sm: Sombra pequeña; bg-light: Fondo gris claro; text-center: Texto centrado; border-0: Elimina los bordes */}
            <Card className="shadow-sm bg-light text-center border-0">
              <Card.Body>
                {/* fw-bold: Fuente en negrita (font-weight: bold) */}
                <Card.Text className="fw-bold">Elemento Ext. {num}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default ExtraGrid;
