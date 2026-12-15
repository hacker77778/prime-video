# Documentación técnica — Proyecto Prime Video

**Autor:** Cristian Freddy Belen Veniz  
**Asignatura:** PRW 200 – Programación Web I  
**Proyecto:** Sitio web demostrativo inspirado en Prime Video.

## 1. Objetivo

Desarrollar una interfaz web de presentación que permita aplicar HTML5, CSS3 y JavaScript, incorporando una distribución adaptable a diferentes pantallas y controles básicos de interacción.

## 2. Descripción general

La página está compuesta por una cabecera, una navegación principal, un panel de búsqueda desplegable, una sección principal de bienvenida, una cuadrícula de pósteres y un pie de página. También contiene una ventana modal que presenta información cuando se pulsan los botones de identificación o suscripción.

## 3. Estructura de archivos

- **`index.html`:** contiene la estructura del documento, metadatos, enlaces a hojas de estilo y JavaScript, navegación, contenido principal, imágenes y ventana modal.
- **`estilos.css`:** define variables de color, estilos generales, cabecera, botones, cuadrícula de pósteres, panel de búsqueda, ventana modal y reglas para pantallas pequeñas.
- **`script.js`:** selecciona elementos del documento y agrega eventos para controlar el menú móvil, la búsqueda y las ventanas informativas.

## 4. Tecnologías y recursos

### HTML5

Se utiliza `<!DOCTYPE html>`, `lang="es"`, codificación UTF-8 y la etiqueta `meta viewport`. El contenido se organiza con elementos como `header`, `nav`, `main`, `section`, `article` y `footer`. Las imágenes incluyen textos alternativos (`alt`) y los botones tienen tipos y etiquetas accesibles.

### CSS3

La hoja de estilos propia utiliza variables CSS, Flexbox, CSS Grid, transiciones, pseudoelementos, sombras, gradientes y media queries. La cuadrícula principal utiliza tres columnas en pantallas amplias y dos columnas en pantallas pequeñas. Se incluye una preferencia para reducir las animaciones cuando el sistema operativo así lo solicita.

### JavaScript

El archivo `script.js` implementa las siguientes funciones:

1. **Menú adaptable:** muestra u oculta la navegación en pantallas pequeñas y actualiza el atributo `aria-expanded`.
2. **Panel de búsqueda:** permite mostrar u ocultar el campo de búsqueda y enfocar el cursor en él.
3. **Respuesta de búsqueda:** presenta el texto ingresado e informa que la demostración no consulta un catálogo real.
4. **Ventanas informativas:** los botones de identificación y suscripción abren una ventana con información sobre el alcance académico del sitio.
5. **Cierre de ventana:** permite cerrar mediante los botones, haciendo clic fuera del cuadro o pulsando Escape.

### Tailwind CSS

El HTML carga Tailwind CSS mediante CDN y utiliza clases de utilidad para apoyar la distribución, espaciado, tipografía y adaptación de algunos elementos. Por ello, la carga inicial requiere conexión a Internet.

## 5. Diseño responsive

El diseño se adapta mediante reglas `@media`. En pantallas de escritorio se presenta el contenido principal en dos columnas y los pósteres en tres columnas. En pantallas de hasta 767 píxeles, el contenido principal pasa a una columna y los pósteres se organizan en dos columnas. Para pantallas de hasta 380 píxeles se reducen algunos tamaños y espacios para aprovechar mejor el área disponible.

## 6. Funcionamiento y limitaciones

El proyecto es una interfaz de demostración. El campo de búsqueda no realiza consultas a una base de datos; únicamente muestra el texto escrito. Los botones de identificación y suscripción no crean cuentas, no autentican usuarios y no procesan pagos. Las imágenes de los pósteres se cargan desde direcciones externas, por lo que su disponibilidad depende de esos servicios y de la conexión a Internet.

## 7. Procedimiento de ejecución

1. Descargar el repositorio.
2. Abrir la carpeta del proyecto.
3. Ejecutar `index.html` en un navegador moderno o mediante Live Server.
4. Probar la navegación, el menú móvil, el buscador y las ventanas informativas.
5. Cambiar el ancho de la ventana para comprobar la adaptación responsive.

## 8. Publicación

El proyecto puede publicarse mediante GitHub Pages desde la rama `main` y la carpeta raíz `/(root)`, siempre que `index.html` se encuentre en la raíz del repositorio.

## 9. Conclusión técnica

El proyecto reúne una estructura HTML organizada, estilos CSS propios y funciones JavaScript para las interacciones principales. La separación de contenido, presentación y comportamiento facilita la lectura y el mantenimiento del código, mientras que las media queries permiten adaptar la interfaz a distintos tamaños de pantalla.
