import React from "react";
import styles from "./Card.module.css";

/**
 * Componente Card: Ejemplo de uso de CSS Modules.
 * Los estilos están encapsulados en Card.module.css para evitar conflictos globales.
 * 
 * @param {string} title - Título de la tarjeta.
 * @param {string} content - Texto descriptivo de la tarjeta.
 */
const Card = ({ title, content }) => {
  return (
    /* Accedemos a las clases mediante el objeto 'styles' importado */
    <div className={styles.card}>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.content}>{content}</p>
    </div>
  );
};

export default Card;
