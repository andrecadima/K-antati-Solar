> Iteración experimental: ver [Primera luz](cinematic/implementation.md), [dirección creativa](cinematic/creative-direction.md) y [sistema de diseño](cinematic/design-system.md). El texto siguiente documenta el baseline preservado.

# Experiencia 3D
Escena procedural Three.js/R3F con maqueta de vivienda de dos plantas, losa con parapeto, garaje de teja, tanque y árboles. Cuatro módulos con textura local de 132 medias celdas, marco y superficie frontal/posterior. Las proporciones son ilustrativas: no equivalen a planos constructivos ni dimensiones del fabricante.

Ocho estados deterministas corresponden a las etapas editoriales. IntersectionObserver sincroniza scroll y controles DOM; cámara amortiguada sin capturar el scroll. Movimiento reducido aplica cortes de cámara. Sol ajustable sin cálculos de producción. No hay animación automática continua; no requiere pausa de una deriva inexistente.

Geometría de cajas agrupada con instancing. Medidas observadas tras optimizar: 28–46 llamadas de dibujo y aproximadamente 4480–5042 triángulos en casa; 4–5 llamadas para módulo. DPR limitado a 1,5 y render bajo demanda. Sombras 1024 y entorno procedural, sin HDRI externos. Un bus de activación concede una escena visible a la vez; el resto muestra pósters. Se desmonta al salir de vista o esconder pestaña.

Pósters WebP generados mediante scripts/posters.mjs desde la misma escena en /escena/poster (ruta disponible únicamente en desarrollo). Fallback SVG inicial, comprobación WebGL2, dispositivos con saveData o memoria baja, error boundary y pérdida de contexto. Formulario y CRM no dependen de WebGL.

Limitaciones actuales: no hay certificación de fidelidad dimensional; los anclajes/cableado son una explicación esquemática; no hay simulación eléctrica ni estudio solar. Las ocho etapas muestran estados finales con transición de cámara, sin todas las microanimaciones propuestas. No se afirma evaluación de FPS sobre Android físico; pendiente medición en dispositivo de feria.

## Correcciones de la revisión visual
La ronda 2 separa el lote y la calle, incorpora cielo con gradiente y posiciones solares por etapa, sombras VSM suaves y detalle de teja/ladrillo. Hero usa estado diurno 9; etapa 8 mantiene atardecer. Etapas 6/7 enfocan los equipos y añaden cable DC/AC, LED y lista de verificaciones. El control solar solo aparece con 3D activo. Controles de etapas fuera del área de imagen, y referencias según el estado.

Medición procedural tras añadir detalle: aproximadamente 60–79 llamadas y 6900–7500 triángulos. Sombras 2048 en escritorio / 1024 en móvil activado; sin preserveDrawingBuffer en producción. Degradación a póster si se acumulan 4 segundos de frames lentos (<30 fps) durante renders de transición, además de fallo de contexto. El póster predeterminado móvil evita inicializar WebGL. La cámara informa modo cut/damped en la evidencia de QA.
