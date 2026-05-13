# Guía de Referencia - Práctica React (Examen DIW)

Este proyecto contiene ejemplos prácticos de los conceptos fundamentales de React. Utilízalo como base para copiar lógica y estructura durante el examen.

## 📂 Estructura de Archivos Importante

Todos los componentes se encuentran en `src/components/`.

### 1. Props y Componentes Básicos
*   **Archivo**: `src/components/WelcomeCard.js`
*   **Qué buscar**: Cómo pasar datos de padre a hijo, valores por defecto (`defaultProps`) y validación (`propTypes`).
*   **Tip**: Mira cómo cambia el color de fondo basado en una prop.

### 2. Estados (`useState`) y Eventos
*   **Archivo**: `src/components/Contador.js`
*   **Qué buscar**: Inicialización de `useState`, funciones para actualizar el estado y manejo de eventos `onClick` en botones.
*   **Archivo**: `src/components/Saludo.js`
*   **Qué buscar**: Manejo de eventos de teclado y botones.

### 3. Ciclo de Vida y Efectos (`useEffect`)
*   **Archivo**: `src/components/ContadorAutomatico.js`
*   **Qué buscar**: Uso de `useEffect` para intervalos (`setInterval`), limpieza de efectos (cleanup) para evitar fugas de memoria.

### 4. Estilos en React (Tres Métodos)
*   **CSS Tradicional**: `src/App.css` (Clases globales).
*   **CSS Modules**: `src/components/Card/Card.js` y `Card.module.css`. (Estilos encapsulados que no chocan con otros).
*   **Styled Components**: `src/components/StyledButton.js`. (CSS escrito directamente en JavaScript con lógica dinámica).

### 5. Integración de Bootstrap
*   **Directorio**: `src/components/BootstrapPractice/`
*   **Modal**: Ver `BootstrapPractice.js` (Estado para abrir/cerrar).
*   **Formularios**: Ver `BootstrapPractice.js` (`Form.Control` y captura de texto).
*   **Grid System**: Ver `EjemploGrid.js` (Breakpoints `lg`, `md`, `xs`).

## 🚀 Comandos Útiles
*   `npm start`: Ejecutar la aplicación.
*   `npm install react-bootstrap bootstrap`: Instalar Bootstrap si no está.

---
*Nota: El archivo `src/App.js` actúa como el centro de mando, alternando entre la práctica de estilos y la de bootstrap mediante un estado.*
