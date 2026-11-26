> Iteración experimental: ver [Primera luz](cinematic/implementation.md), [dirección creativa](cinematic/creative-direction.md) y [sistema de diseño](cinematic/design-system.md). El texto siguiente documenta el baseline preservado.

# Delegación y fases

## Responsabilidad
Codex: coordinación, arquitectura, implementación, integración, seguridad y pruebas.
Claude Code solicitado: Opus 5.5, esfuerzo xhigh; dirección creativa, sistema visual, experiencia y revisión visual. Delegación mediante Orca real, sin sustituirla por subagentes internos.

## Secuencia
1. Descubrimiento: repositorio vacío, PDF de 86 páginas y logo inspeccionados; requisitos y trazabilidad escritos.
2. Delegar especificación creativa a Claude y confirmar respuesta operativa con modelo/esfuerzo disponibles. Claude solo edita docs/design-system.md y docs/creative-direction.md.
3. Codex revisa viabilidad y documenta acuerdo antes de implementar frontend.
4. Implementar web, escenas 3D y modo presentación según diseño.
5. Captura persistente y CRM protegido; pruebas de integración.
6. Entregar capturas reales desktop/móvil a Claude; aplicar correcciones y repetir comprobaciones afectadas.
7. Documentar ejecución, respaldo/restauración, despliegue y resultados medidos.

Trabajo dependiente secuencial. No ediciones simultáneas de archivos compartidos. No declarar aceptación visual sin páginas renderizadas inspeccionadas por Claude.

## Capacidades descubiertas
Orca CLI con worker-start, selección de modelo/esfuerzo y mensajería; Claude Code 2.1.322; Node 26.10.0; Python pypdf y pypdfium2; automatización de navegador vía Orca y CUA. Blender ausente en PATH. Skills disponibles pertinentes: orchestration (invocada), pdf (invocada), react-best-practices, verification, sites (evaluar su flujo local si aplica). No hay skill dedicada Three.js/R3F/Blender en el catálogo de esta sesión. Vitest/Playwright se instalarán con el proyecto si son apropiados. Se verifican dependencias y versiones antes de implementar.

Estado del despacho: pendiente de recibo Orca. La especificación devuelta será evidencia de funcionamiento; el recibo de lanzamiento por sí solo no basta.

## Handoff verificado y acuerdo de implementación
Despacho real ctx_5486e5a4f667; task_e542bb45907c; run_d3e9b329ae1d. Orca confirmó ready con claude-opus-5-5, xhigh. worker_done recibido y documentos inspeccionados; Claude verificó proceso y contexto como Opus 5.5. Se acepta «Amanecer en el valle», sus fuentes y paleta, secuencia, maqueta y CRM. Sin discrepancia de modelo reportada.

Codex elige CSS con tokens y opción B de escena bajo demanda, con exclusión por evento para limitar contexto activo. Sin GSAP ni Blender; estados deterministas y cámara amortiguada. Cabecera usa solo wordmark oficial, alternativa explícita de Claude que no requiere nueva composición. Fuentes y pósters autoalojados. Deriva automática omitida para reducir GPU, se mantienen navegación y sol manuales. La revisión con capturas reales se despacha tras los checks locales.
