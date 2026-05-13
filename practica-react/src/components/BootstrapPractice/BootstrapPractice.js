import React, { useState } from "react";
// Importamos los componentes necesarios de react-bootstrap
import { Button, Modal, Container, Form, Stack } from "react-bootstrap";
// Importamos los estilos globales de Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";

// Importación de componentes de rejilla creados para la práctica
import EjemploGrid from "./EjemploGrid";
import ExtraGrid from "./ExtraGrid";

/**
 * BootstrapPractice: Componente principal que unifica todos los ejercicios de Bootstrap.
 */
function BootstrapPractice() {
  // Estado para controlar la visibilidad del Modal
  const [show, setShow] = useState(false);
  
  // Ejercicio adicional 3: Estado para almacenar el texto del campo de entrada
  const [inputText, setInputText] = useState("");

  // Funciones para abrir y cerrar el modal
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  // Ejercicio adicional 3: Acción al pulsar Guardar en el Modal
  const handleSave = () => {
    alert(`Texto ingresado y guardado: ${inputText}`);
    handleClose(); // Cerramos el modal tras la acción
  };

  return (
    // mt-5: Aplica un margen superior (margin-top) de nivel 5
    <Container className="mt-5">
      {/* text-center: Centra el texto; p-4: Padding de nivel 4; bg-primary: Fondo azul primario; 
          text-white: Texto blanco; rounded: Bordes redondeados; shadow-sm: Sombra pequeña; mb-5: Margen inferior 5 */}
      <div className="text-center p-4 bg-primary text-white rounded shadow-sm mb-5">
        <h1>MI PÁGINA REACT-BOOTSTRAP DE DIW</h1>
        <p>Ejemplo de uso de componentes de interfaz con Bootstrap</p>
      </div>
      
      {/* justify-content-center: Centra el contenido horizontalmente en el flexbox; mb-5: Margen inferior 5 */}
      <Stack direction="horizontal" gap={3} className="justify-content-center mb-5">
        <Button variant="primary" size="lg" onClick={handleShow}>
          Abrir Modal
        </Button>

        <Button variant="success" onClick={() => alert("¡Acción Exitosa!")}>
          Botón Éxito
        </Button>
        <Button variant="danger" onClick={() => alert("¡Acción Peligrosa!")}>
          Botón Peligro
        </Button>
      </Stack>

      {/* Modal centrado en pantalla */}
      <Modal show={show} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Ventana de Bienvenida</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>¡Este es un modal personalizado con React-Bootstrap!</p>
          
          {/* mt-4: Margen superior de nivel 4 */}
          <Form.Group className="mt-4">
            {/* fw-bold: Aplica una fuente en negrita (font-weight: bold) */}
            <Form.Label className="fw-bold">Ingresa tu comentario:</Form.Label>
            <Form.Control 
              type="text" 
              placeholder="Escribe aquí para guardar..." 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
            />
            {/* text-muted: Aplica un color de texto suavizado/grisáceo */}
            <Form.Text className="text-muted">
              Lo que escribas se mostrará en un alert al guardar.
            </Form.Text>
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cerrar
          </Button>
          <Button variant="primary" onClick={handleSave}>
            Guardar Cambios
          </Button>
        </Modal.Footer>
      </Modal>

      {/* my-5: Aplica margen vertical (superior e inferior) de nivel 5 */}
      <hr className="my-5" />

      {/* SECCIÓN: SISTEMA DE REJILLA (Captura 2 + Ejercicios 4 y 5a) */}
      <EjemploGrid />

      {/* SECCIÓN: REJILLA EXTERNA (Ejercicio 5b) */}
      <ExtraGrid />
      
    </Container>
  );
}

export default BootstrapPractice;
