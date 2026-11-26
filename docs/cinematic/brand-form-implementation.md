# Marca y formulario — implementación del feedback

Dirección de Claude Opus 5.5 mediante Orca: dispatch `ctx_45bd863d9afe`, task `task_1252aede8cfa`, `brand-form-refinement.md`. Codex implementó en el worktree experimental. El original permanece intacto.

- `cinematic-brand.tsx` comparte firma horizontal (símbolo + wordmark oficiales) y logo completo en cabecera, menú, Nosotros, presentación y pie. La firma tiene más tamaño al abrir y se compacta al desplazarse. La versión móvil cabe desde 320 px.
- Nosotros usa una cartela editorial: logo completo, especialidad, Cochabamba y número de sección. El texto y el logo se alinean en dos columnas; el título ocupa dos líneas en escritorio. No se inventaron datos.
- Se restauraron de la referencia original la tarjeta blanca de 16 px de radio, campos redondeados, títulos sans, etiquetas, espaciado, botón solar, consentimiento, errores y confirmación. El modal de presentación usa la misma apariencia.
- `lead-form.tsx`, validación, API, SQLite y CRM no se modificaron en esta iteración.

## Tratamiento de marca

Se ensayaron dos eliminaciones de fondo mediante la herramienta image_gen; ambas se descartaron por bordes defectuosos y NO se integraron. No se usa un logo generado.

En su lugar, el componente SVG renderiza el PNG oficial original, sin modificarlo. Un compositor SVG obtiene el alfa a partir del blanco y trata el borde con operaciones nativas; los recortes de la misma fuente conforman símbolo, nombre y lockup. El contenedor SVG recorta cada parte sin desbordamiento. Este cambio de implementación respecto al script raster propuesto evita generar un nuevo bitmap de marca y funciona sin JavaScript. No se ejecutó el script `brand-alpha` ni se afirman sus métricas; los archivos originales siguen RGB y sin cambios.

## Comprobación

- TypeScript correcto.
- Build de producción y ocho E2E: registro persistente, CRM, autenticación, idempotencia, exportación, accesibilidad automatizada, scroll, menú, presentación y fallbacks.
- Capturas reales en `output/cinematic/refinement/`, mediante `scripts/brand-refinement-captures.mjs`: hero normal/compacto, menú móvil, Nosotros, formulario, error, pie y capítulos de presentación.
- Chrome: sin errores JavaScript y sin scroll horizontal a 320, 360, 390, 768, 1080, 1440 y 1920 px. WebKit móvil sin desborde; logo inspeccionado en captura real.
- Arte fuente y lógica de formulario idénticos al original. SHA256 de los 217 archivos del original sin cambios.
- Revisión final de Claude: **ACEPTADO**, sin bloqueantes. Informe: `brand-form-review.md`; dispatch `ctx_a69feceb6b5c`, tarea `task_c2933532f68c`. Inspeccionó las nueve capturas obligatorias, las opcionales y las dos referencias del formulario original. Revisión por capturas, sin sesión en vivo.
