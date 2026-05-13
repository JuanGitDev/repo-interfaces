import React, { useState } from "react";

/**
 * Componente Contador: Un ejemplo de gestión de estado interactivo.
 * Permite incrementar, decrementar, resetear y sumar de 2 en 2 con límites definidos.
 */
function Contador() {
  // Inicializamos el estado 'count' a 0 usando el hook useState
  const [count, setCount] = useState(0);

  // Definimos constantes para los límites de la lógica de negocio
  const MAX_LIMIT = 20;
  const MIN_LIMIT = 0;

  // Función para incrementar el valor de 1 en 1
  const incrementar = () => {
    if (count < MAX_LIMIT) {
      setCount(count + 1);
    }
  };

  // Función para decrementar el valor de 1 en 1
  const decrementar = () => {
    if (count > MIN_LIMIT) {
      setCount(count - 1);
    }
  };

  // Función para volver el contador a 0
  const resetear = () => {
    setCount(0);
  };

  // Función para sumar de 2 en 2, respetando el límite máximo
  const sumarDos = () => {
    if (count + 2 <= MAX_LIMIT) {
      setCount(count + 2);
    } else if (count < MAX_LIMIT) {
      setCount(MAX_LIMIT);
    }
  };

  return (
    <div style={{ textAlign: 'center', margin: '20px' }}>
      <h2>Contador Interactivo: {count}</h2>
      
      {/* Botones con lógica condicional para deshabilitarse (disabled) en los límites */}
      <button onClick={incrementar} disabled={count >= MAX_LIMIT} style={buttonStyle}>
        Incrementar
      </button>
      <button onClick={decrementar} disabled={count <= MIN_LIMIT} style={buttonStyle}>
        Decrementar
      </button>
      <button onClick={resetear} disabled={count === 0} style={buttonStyle}>
        Resetear
      </button>
      
      <br />
      
      <button onClick={sumarDos} disabled={count >= MAX_LIMIT} style={{ ...buttonStyle, marginTop: '10px', backgroundColor: '#e74c3c', color: 'white' }}>
        Sumar de 2 en 2
      </button>
    </div>
  );
}

// Estilo sencillo para los botones del contador
const buttonStyle = {
  padding: '8px 16px',
  margin: '5px',
  cursor: 'pointer',
  borderRadius: '4px',
  border: '1px solid #ccc'
};

export default Contador;
