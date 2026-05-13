import React from 'react';
// Importamos los estilos de Bootstrap
import 'bootstrap/dist/css/bootstrap.min.css';
// Importamos los componentes creados
import Header from './components/Header';
import Hero from './components/Hero';
import GridSection from './components/GridSection';

/**
 * App: Componente raíz que ensambla la interfaz completa.
 */
function App() {
  return (
    /* Usamos un contenedor principal con fuente sans-serif para un look moderno */
    <div className="App" style={{ fontFamily: '"Segoe UI", Roboto, Helvetica, Arial, sans-serif' }}>
      
      {/* 1. Cabecera con Menú Nav (Adaptativo) */}
      <Header />
      
      <main>
        {/* 2. Sección Hero (Distribución 2 columnas en LG) */}
        <Hero />
        
        {/* 3. Rejillas de contenido (Basadas en los diagramas de la práctica) */}
        <GridSection />
      </main>

    </div>
  );
}

export default App;
