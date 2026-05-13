# Guía de Referencia - Interfaz Completa CIFP La Laboral (Examen DIW)

Este proyecto es un ejemplo de una interfaz profesional, responsiva y completa utilizando **React-Bootstrap**. Ideal para consultar estructuras de diseño complejas y componentes de UI.

## 📂 Componentes de la Interfaz (`src/components/`)

### 1. Cabecera Responsiva (Navbar)
*   **Archivo**: `src/components/Header.js`
*   **Qué buscar**: Uso de `<Navbar>`, `<Nav.Link>` y cómo crear un logo personalizado con CSS inline (ideal si no tienes imágenes a mano).
*   **Concepto**: `expand="lg"` para el menú hamburguesa automático.

### 2. Sección Hero (Banner Principal)
*   **Archivo**: `src/components/Hero.js`
*   **Qué buscar**: Distribución de 2 columnas (`lg={6}`) que se apilan en móviles.
*   **Funcionalidad**: Ejemplo de contador de "Me gusta" con `useState` y botones de Bootstrap.
*   **Imágenes**: Cómo usar `object-fit: cover` para que las imágenes grandes no deformen el layout.

### 3. Rejillas de Contenido y Layout
*   **Archivo**: `src/components/GridSection.js`
*   **Qué buscar**: 
    *   **Filas y Columnas**: Diferentes combinaciones de `Col` (2 columnas, 3 columnas, centrado).
    *   **Cards**: Uso de tarjetas de Bootstrap para servicios o noticias.
    *   **Separadores**: Bloques de color para dividir secciones.
    *   **Footer**: Estructura básica de pie de página.

## 🎨 Claves de Diseño (Clases de Bootstrap)
En este proyecto se han comentado todas las clases de utilidad. Busca comentarios como:
*   `mt-5` / `mb-4`: Márgenes.
*   `p-4`: Padding.
*   `text-center`: Alineación.
*   `bg-primary` / `bg-light`: Colores de fondo.
*   `shadow-sm` / `shadow-lg`: Sombras.

## 🚀 Requisitos
*   `npm install react-bootstrap bootstrap`
*   Importante: Asegúrate de tener `import 'bootstrap/dist/css/bootstrap.min.css';` en tu `App.js`.

---
*Este proyecto demuestra cómo maquetar una web desde cero basándose en un diagrama de bloques de colores.*
