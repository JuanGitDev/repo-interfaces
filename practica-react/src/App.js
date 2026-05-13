import React, { useState } from 'react';
import './App.css';

// --- IMPORTACIÓN DE COMPONENTES ---

// Componentes de la práctica de Estilos (CSS Modules y Styled Components)
import Card from './components/Card/Card';
import Button from './components/Card/Button';
import styles from './components/Card/Card.module.css';
import StyledButton from './components/StyledButton';

// Componentes de la nueva práctica de Bootstrap
import BootstrapPractice from './components/BootstrapPractice/BootstrapPractice';

// Componentes de prácticas anteriores (Props, Estados y Eventos)
import ContadorAutomatico from './components/ContadorAutomatico';
import Saludo from './components/Saludo';
import Contador from './components/Contador';
import WelcomeCard from './components/WelcomeCard';

function App() {
  // Estado para el modo oscuro
  const [darkMode, setDarkMode] = useState(false);
  
  // Estado para alternar entre las diferentes prácticas (Menú de navegación)
  const [activeTab, setActiveTab] = useState('styles');

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={`App ${darkMode ? 'dark-mode' : ''}`}>
      
      {/* BARRA DE NAVEGACIÓN SIMPLE (Para no mezclar Bootstrap con Estilos Tradicionales) */}
      <nav style={navStyle}>
        <button 
          onClick={() => setActiveTab('styles')} 
          style={activeTab === 'styles' ? activeBtnStyle : btnNavStyle}
        >
          🎨 Práctica Estilos/Props
        </button>
        <button 
          onClick={() => setActiveTab('bootstrap')} 
          style={activeTab === 'bootstrap' ? activeBtnStyle : btnNavStyle}
        >
          🅱️ Práctica Bootstrap
        </button>
        
        <button onClick={toggleTheme} style={themeBtnStyle}>
          {darkMode ? "☀️ Claro" : "🌙 Oscuro"}
        </button>
      </nav>

      {/* RENDERIZADO CONDICIONAL SEGÚN LA PESTAÑA SELECCIONADA */}
      
      {activeTab === 'bootstrap' ? (
        /* VISTA DE LA PRÁCTICA DE BOOTSTRAP */
        <BootstrapPractice />
      ) : (
        /* VISTA DE LAS PRÁCTICAS DE ESTILOS, PROPS Y ESTADOS */
        <div style={{ padding: '20px' }}>
          
          <div className={styles.container}>
            <h1>PRÁCTICA: CSS MODULES</h1>
            <Card title="Tarjeta 1" content="Contenido Tarjeta 1" />
            <Card title="Tarjeta 2" content="Contenido Tarjeta 2" />
            <div className="div_button">
              <Button label="Haz clic" onClick={() => alert("¡HOLA DIW!")} />
            </div>
          </div>

          <hr />

          <div style={{ padding: '20px' }}>
            <h1>PRÁCTICA: STYLED COMPONENTS</h1>
            <StyledButton text="PULSAME" />
          </div>

          <hr />

          <h1>MI CONTADOR AUTOMÁTICO</h1>
          <ContadorAutomatico />
          
          <hr />
          
          <h1>EJEMPLO EVENTOS</h1>
          <Saludo />
          
          <hr />
          
          <h1>CONTADOR PERSONALIZABLE</h1>
          <Contador />

          <hr />

          <h1>COMPONENTES Y PROPS</h1>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingBottom: '50px' }}>
            <WelcomeCard nombre="Jose" color={darkMode ? "#2c3e50" : "#e6f7ff"} />
            <WelcomeCard nombre="Pepe" color={darkMode ? "#4b0082" : "#fff1f0"} />
            <WelcomeCard nombre="Fulano" color={darkMode ? "#006400" : "#f6ffed"} />
            <WelcomeCard nombre="Zutano" color={darkMode ? "#8b4513" : "#fffbe6"} />
            <WelcomeCard color={darkMode ? "#333333" : "white"} />
          </div>
        </div>
      )}
    </div>
  );
}

// --- ESTILOS PARA LA NAVEGACIÓN ---
const navStyle = {
  backgroundColor: '#282c34',
  padding: '10px',
  display: 'flex',
  justifyContent: 'center',
  gap: '15px',
  position: 'sticky',
  top: 0,
  zIndex: 2000,
  boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
};

const btnNavStyle = {
  padding: '8px 16px',
  cursor: 'pointer',
  borderRadius: '20px',
  border: '1px solid white',
  backgroundColor: 'transparent',
  color: 'white',
  fontWeight: 'bold',
  transition: 'all 0.3s'
};

const activeBtnStyle = {
  ...btnNavStyle,
  backgroundColor: 'white',
  color: '#282c34'
};

const themeBtnStyle = {
  ...btnNavStyle,
  marginLeft: 'auto',
  border: 'none',
  fontSize: '18px'
};

export default App;
