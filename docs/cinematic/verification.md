# Verificación — 11 noviembre 2026

## Ejecutado

- `npm run typecheck`: correcto.
- `npm test`: 5 pruebas, 2 archivos, correctas. Incluye persistencia entre procesos y restauración de un respaldo SQLite aislado.
- `npm run test:e2e`: build de producción y 8 pruebas Playwright/Chrome correctas, servidor 3104 y base sintética nueva.
- Recorridos: registro desde formulario, validación/consentimiento, idempotencia, autenticación, rechazo sin sesión y origen ajeno, búsqueda/listado, estado, notas, edición, CSV, eliminación y cierre de sesión.
- Responsive: 320, 360, 390, 768, 1080, 1440 y 1920 px, sin desborde horizontal en la prueba.
- Teclado: menú/cierre/restauración de foco, seis etapas, cinco capítulos y modal de registro.
- Axe: sin infracciones detectadas en `/`, `/admin`, `/privacidad` y `/presentacion` para etiquetas WCAG A/AA incluidas. El análisis automatizado no acredita toda la norma.
- Sin WebGL: texto y póster, sin canvas. Sin JavaScript: seis artículos con imágenes cargadas. Actualización por petición de Andre: móvil inicia con 3D habilitado; se comprueba su arranque al entrar en vista, el cambio manual a estática y su restablecimiento al recargar.
- SHA256: 217 archivos originales comparados con la captura inicial, cero cambios. Original 3100 y experimental 3001 devuelven HTTP 200.

## Rendimiento medido

Medición histórica anterior a los ajustes de marca y al 3D automático móvil. Producción local en 3005; Chrome headless; una corrida por perfil Lighthouse con su throttling simulado. No representa un Android físico ni la red/pantalla de feria.

| Perfil | Performance | Accesibilidad | Buenas prácticas | LCP | TBT | CLS |
|---|---:|---:|---:|---:|---:|---:|
| Móvil | 95 | 100 | 100 | 2,988 s | 1,5 ms | 0 |
| Escritorio | 100 | 100 | 100 | 0,579 s | 0 ms | 0 |

El LCP móvil supera el objetivo orientativo de 2,5 s. No se declara cumplido ese umbral. Se evitó inicializar contextos WebGL en la portada móvil y se redujo la fuente Fraunces a los ejes usados. La primera medición móvil tenía TBT de 248 ms; la posterior, 1,5 ms. Sin bucle adicional de ajustes.

Renders de etapas de escritorio: 56–78 draw calls, 7.138–7.674 triángulos; el detalle por cámara está en `output/cinematic/render-metrics.json`. Render a demanda, DPR máximo 1,5. No se afirma una tasa de FPS en un teléfono físico.

Hero provisional: 26 KB AVIF escritorio / 30 KB WebP móvil, aproximadamente. Imágenes y fuentes locales; el registro requiere servidor. `output/cinematic/performance-summary.json` y `lighthouse-*.json` contienen las mediciones crudas.

## Evidencia visual

`scripts/cinematic-captures.mjs` captura escritorio 1440×900, móvil 390×844, frontal/posterior del módulo, seis etapas, servicios/nosotros/contacto, errores/éxito, CRM con lead sintético, presentación, movimiento reducido, WebGL desactivado y WebKit móvil. Rutas y resultado real en `output/cinematic/`.

Chrome: cero errores JavaScript, sin 404/500; una respuesta 400 esperada al enviar el formulario vacío. Lead sintético capturado desde el formulario y visto en el CRM de la base de medición. WebKit móvil: portada visible y sin desborde. Escritorio: un canvas activo; móvil: cero de inicio.

JavaScript descargado en la portada: 139.406 bytes gzip móvil (sin 3D) y 417.936 escritorio (incluye precarga 3D al estar la siguiente sección a un viewport). Son sumas gzip locales de los chunks solicitados; no un presupuesto de una red física.

La revisión de Claude de estas capturas se registra aparte tras recibirla. No equivale a probar todas las combinaciones de dispositivos reales.

## Pendiente explícito

- Fotografías A1/A2 Higgsfield: MCP conectado pero cuenta con cero créditos. Renders 3D provisionales integrados y rotulados; no hay imágenes generadas por Higgsfield ni modelos Blender externos inventados.
- Confirmar archivos `.blend`/`.glb` externos si existen; no están en el proyecto ni Descargas.
- Validación en el equipo y pantalla reales de feria.
- Operación pública: confirmar responsable de datos, canal oficial y conservación, como ya documenta el baseline. Esta entrega no publica infraestructura.

## Cierre de la revisión visual
Claude abrió 23 capturas reales y entregó aceptación condicionada en `visual-review.md` (dispatch `ctx_0d3bcd435d2e`). Codex corrigió C1: la barra usa el borde real del hero y su propia altura, con actualización en resize. Se añadió prueba de ancla directa, DESLIZA y Menú → Tecnología; ocho pruebas E2E pasaron. Se inspeccionó `desktop-tecnologia-corrected.png`: barra sólida, sin superposición del pie del hero. No se hizo una segunda ronda de diseño.

También se aplicaron S1 (imagen provisional de Servicios con módulos en el techo) y S2 (pila mono del sistema antes de cargar Plex). S3–S6 quedan como sugerencias no bloqueantes para la siguiente iteración. Las fotografías Higgsfield siguen pendientes de saldo; no se declara completada su producción.

## 3D activado por defecto — petición de Andre
Se eliminó la selección estática inicial por tamaño de pantalla y ahorro de datos. El módulo, la instalación y las escenas de presentación arrancan con 3D habilitado al entrar en vista. Se mantiene un solo canvas activo, la opción manual estática y la recuperación mediante póster ante fallo de WebGL/rendimiento. Recargar devuelve la configuración inicial 3D.

Build y nueve pruebas E2E correctas. Incluyen arranque automático móvil, desactivación manual, restablecimiento al recargar, presentación móvil y módulo con ahorro de datos; también se conservan las pruebas de fallback sin WebGL/JS y CRM.

## Corrección de fluidez tras pausa
Se reprodujo y corrigió una desactivación falsa del 3D causada por contar el tiempo de inactividad del render bajo demanda como lentitud. La cámara y el giro también limitan el intervalo de reanudación. Build y diez E2E correctas, incluida la pausa real de 5,5 segundos con movimiento normal. Ver `smoothness-fix.md` y la evidencia antes/después en `output/cinematic/smoothness/`.
