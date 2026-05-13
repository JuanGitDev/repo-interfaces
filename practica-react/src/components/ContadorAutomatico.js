import React, { useState, useEffect } from 'react';

/**
 * Componente ContadorAutomatico: Demuestra el uso de efectos secundarios (side effects).
 * Utiliza useEffect para manejar un intervalo que actualiza el estado automáticamente.
 */
function ContadorAutomatico() {
  // Inicializamos el contador en 100
  const [count, setCount] = useState(100);

  // useEffect se ejecuta después de que el componente se monta
  useEffect(() => {
    // Creamos un intervalo que resta 1 cada segundo (1000ms)
    const interval = setInterval(() => {
      setCount((prevCount) => prevCount - 1);
    }, 1000);

    // FUNCIÓN DE LIMPIEZA: Es vital para evitar fugas de memoria (memory leaks).
    // Se ejecuta cuando el componente se destruye (desmonta).
    return () => clearInterval(interval);
  }, []); // El array vacío [] indica que solo se ejecute una vez al montar

  return (
    <div style={{ padding: '10px', backgroundColor: '#f4f4f4', borderRadius: '5px', display: 'inline-block' }}>
      <h2 style={{ color: '#333' }}>Cuenta atrás: {count}</h2>
    </div>
  );
}

export default ContadorAutomatico;
