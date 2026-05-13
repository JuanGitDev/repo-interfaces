import React from 'react';
import PropTypes from 'prop-types';

/**
 * Componente WelcomeCard: Muestra un saludo personalizado con un color de fondo dinámico.
 * 
 * @param {string} nombre - Prop que recibe el nombre del usuario (por defecto 'Invitado').
 * @param {string} color - Prop que recibe el color de fondo (por defecto 'white').
 */
function WelcomeCard({ nombre = 'Invitado', color = 'white' }) {
  return (
    /* Aplicamos estilos en línea para que el color sea dinámico desde las props */
    <div className="welcome-card" style={{
      border: '1px solid black',
      padding: '10px',
      margin: '10px',
      backgroundColor: color,
      borderRadius: '8px',
      width: '300px',
      textAlign: 'center',
      transition: 'all 0.5s ease' // Transición suave para cambios de color
    }}>
      <h2>¡Hola {nombre}!</h2>
      <p>¡Bienvenid@ a DIW!</p>
    </div>
  );
}

// Validación de tipos para asegurar que los datos recibidos son correctos
WelcomeCard.propTypes = {
  nombre: PropTypes.string,
  color: PropTypes.string
};

export default WelcomeCard;
