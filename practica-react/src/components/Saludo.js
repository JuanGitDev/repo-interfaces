import React from 'react';

/**
 * Componente Saludo: Ejemplo básico de gestión de eventos (Events).
 * Muestra cómo capturar el clic de un usuario y ejecutar una acción (alert).
 */
function Saludo() {
  // Manejador para el primer botón
  const manejaClic = () => {
    alert("¡Bienvenid@ a DIW!");
  };

  // Manejador para el segundo botón con mensaje personalizado
  const manejaClicDiferente = () => {
    alert("¡Este es un mensaje diferente y personalizado!");
  };

  return (
    <div style={{ margin: '20px' }}>
      {/* Asociamos la función al evento onClick */}
      <button onClick={manejaClic} style={btnStyle}>PÚLSAME</button>
      <button onClick={manejaClicDiferente} style={btnStyle}>OTRO MENSAJE</button>
    </div>
  );
}

// Estilo sencillo para los botones de la práctica
const btnStyle = {
  padding: '10px 20px',
  margin: '5px',
  cursor: 'pointer',
  fontSize: '14px'
};

export default Saludo;
