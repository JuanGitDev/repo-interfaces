# MEMORIA DE PROYECTO: ECOHORIZON
**Asignatura:** Desarrollo de Interfaces Web (DIW)  
**Unidades de Trabajo:** UT4 y UT5 (Accesibilidad y Usabilidad)

---

## 1. DISEÑO WEB ACCESIBLE

### Finalidad y Temática
**EcoHorizon** es una plataforma de turismo sostenible y accesible. Su objetivo es ofrecer destinos turísticos que respeten el medio ambiente y que sean plenamente disfrutables por personas con diversas capacidades (motrices, sensoriales o cognitivas).

### Usuarios Destinatarios
1.  **Turistas concienciados**: Personas interesadas en reducir su huella de carbono.
2.  **Personas con discapacidad**: Usuarios que requieren información precisa sobre accesibilidad en destinos.
3.  **Personas mayores**: Que valoran la legibilidad y la facilidad de navegación.

### Funciones de Accesibilidad Implementadas (WCAG 2.1)
*   **Perceptibilidad**: Uso de textos alternativos (`alt`) en todas las imágenes. Contraste de colores alto (Verde oscuro #2d5a27 sobre fondo claro).
*   **Operabilidad**: Navegación completa por teclado con indicadores de foco personalizados (`outline` naranja llamativo).
*   **Comprensibilidad**: Estructura de navegación consistente en todas las páginas. Formularios con etiquetas claras (`<label>`) y atributos `aria-required`.
*   **Robustez**: Código HTML5 semántico válido para lectores de pantalla.

### Posibles Problemas Detectados
*   El carrusel de imágenes puede ser difícil de seguir para usuarios con dificultades cognitivas si el tiempo de transición es muy rápido (se ha mitigado permitiendo el control manual).

---

## 2. DISEÑO WEB USABLE (RESPONSIVE DESIGN)

El sitio ha sido diseñado bajo la premisa de "Mobile First", asegurando que el contenido sea legible en cualquier dispositivo.

### Estructura de Celdas por Tamaño
*   **Pequeño (Mobile, <576px)**: Estructura de 1 columna. Los elementos se apilan verticalmente. El menú se contrae en un botón hamburguesa. Se ocultan elementos decorativos secundarios para evitar el "scroll" infinito.
*   **Mediano (Tablet, 768px)**: Estructura de 2 columnas para tarjetas de destinos y servicios. El menú permanece contraído o se expande según la densidad de información.
*   **Grande (Desktop, >992px)**: Estructura de 3 o 4 columnas. Menú de navegación completo con submenús desplegables.

### Ocultar/Mostrar Contenido
*   Se utiliza la clase `.hide-on-mobile` (definida en `estilos.css`) para ocultar imágenes de fondo pesadas o textos extremadamente largos en móviles, priorizando la acción de "Reserva" o "Contacto".

---

## 3. IMPLEMENTACIÓN DEL SITIO WEB

### Decisiones Técnicas
*   **Framework**: Bootstrap 5.3 para el sistema de rejilla y componentes UI (Navbar, Carousel, Cards).
*   **Estilos Propios**: Archivo `estilos.css` para definir la identidad visual y reforzar la accesibilidad (foco de teclado, espaciado).
*   **Consistencia**: Se ha mantenido el Header y Footer idénticos en las 4 páginas (`index`, `destinos`, `servicios`, `contacto`) para reducir la carga cognitiva del usuario.

### Páginas Implementadas
1.  **Inicio**: Presentación de marca y slider interactivo.
2.  **Destinos**: Galería de lugares con etiquetas de sostenibilidad.
3.  **Servicios**: Detalle de valor añadido (guías inclusivas, hoteles eco).
4.  **Contacto**: Formulario funcional con validación y accesibilidad.

---

## 4. ANÁLISIS Y VERIFICACIÓN DE ACCESIBILIDAD

### Evaluación Automática (Simulación)
Se ha diseñado el uso de la herramienta **Lighthouse** (Chrome DevTools) y **WAVE**.  
*   **Resultados esperados**: Puntuación superior a 95/100 en Accesibilidad.
*   **Puntos verificados**: Atributos `lang="es"`, presencia de `aria-labels` en botones sin texto, y ratios de contraste de color.

### Análisis Manual
*   **Nivel de Conformidad**: WCAG 2.1 Nivel **AA**.
*   **Prueba de Teclado**: Se ha verificado que se puede navegar por toda la web usando solo `TAB` y `ENTER`, incluyendo los submenús desplegables.

---

## 5. ANÁLISIS Y VERIFICACIÓN DE USABILIDAD

### Método por Inspección (Experto)
Se propone realizar una **Evaluación Heurística** basada en las 10 reglas de Nielsen:
*   **Visibilidad del estado del sistema**: Uso de indicadores "active" en el menú.
*   **Consistencia y estándares**: Uso de iconos universales (lupa para buscar, hamburguesa para menú).

### Método de Test con Usuarios
Se diseñaría una prueba con 5 usuarios de perfiles variados:
1.  **Tarea 1**: "Encuentra un destino en América y consulta su accesibilidad".
2.  **Tarea 2**: "Envía una duda a través del formulario de contacto".
*   **Evaluación Objetiva**: Tiempo de realización de la tarea y número de errores cometidos.
*   **Evaluación Subjetiva**: Cuestionario **SUS (System Usability Scale)** al finalizar para medir la satisfacción percibida.
