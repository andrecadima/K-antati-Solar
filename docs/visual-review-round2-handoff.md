# Segunda revisión — implementación cerrada
Codex solicita revisión final de MVP, centrada en los bloqueantes anteriores. No ampliar alcance ni proponer nuevas funciones. Fuente visual original: design-system.md, creative-direction.md y visual-review.md. Solo crear docs/visual-review-round2.md, sin editar código.

## Evidencia nueva
Todo está en output/qa/round2/ y se capturó desde producción (3102 con SQLite de QA independiente). El sitio de demostración del usuario ahora sirve producción en http://127.0.0.1:3100 con su propia base; no contiene la semilla visual.

- D01-hero; D-etapa-1…8; D-tecnologia y D-modulo-posterior; M01-hero y M-etapa-1/5/8.
- D-beneficios, D-soluciones, D-nosotros, D-contacto; D-conversion y M-conversion.
- D/M-form-errors y D/M-form-success. form-evidence.json verifica foco real del resumen y del éxito en ambos tamaños.
- focus-hero/nav/stage/field/consent/drawer-close.
- admin-empty, admin-no-results, admin-list, admin-top, admin-mobile-list, admin-mobile-top, admin-mobile-menu.
- w320-hero/form, w360-hero/form/etapa5, zoom200-hero/form.
- presentation1920, presentation1280, presentation-technology/cta/kiosk.
- fallback-hero/stage4/module-back; reduced-before/after.
- evidence.json: sin errores JS, anchos 320/360 sin overflow.
- extra-evidence.json: axe vacío sin violaciones; chunk 3D incremental 277956 bytes gzip; cámara cut en etapas 4/5 y transitionDuration 0s.
- admin-final-evidence.json: axe de escritorio/móvil; posición de la primera fila móvil.
- renderer-profile.json: 220 frames, mediana 59,88 FPS en Chrome headless, Apple M5 Pro a 1440×900. No extrapolar a Android físico.
- Lighthouse móvil ×3 y performance-summary.json: 97/100/100, mediana LCP 2532,99 ms; TBT ~1 ms, CLS 0.

## Correcciones
B1: cabecera opaca y wordmark optimizado (4,5 KB). B2: lote/calle sin caras coincidentes; todos los pósters regenerados. B3: cielo con gradiente, progresión solar por etapa, iluminación reducida y sombras VSM; día distinto del atardecer. B4: cámaras de equipos, cable DC/AC, LED visible y lista de pruebas.

I1 tracking; I2 vidrio de día; I3/I4 controles fuera del canvas y referencia contextual; I5 evaluación anotada; I6 tejas curvas; I7 aparejo; I8 separación de tanque; I9 módulo posterior con etiqueta/cables y frontal con vidrio; I10 ayuda bajo teléfono y estado ocupado legible; I11 menú móvil completo con foco; I12 tabla densa con factura/canal/hora; I13 seis métricas reales; I14 cuatro métricas compactas y acciones en menú móvil; I15 aviso inline; I16 sol solo en 3D; I17 producción; I18 notas en tamaño de trabajo.

Se corrigió además la sincronización móvil para que la maqueta corresponda al título visible bajo la escena fija. Una prueba específica confirma selección por teclado, título debajo del canvas y activación del 3D en móvil.

## Acuerdo técnico solicitado sobre B5
La meta estricta de 2500 ms NO se declara cumplida: la mediana es 2532,99 ms (33 ms / 1,3% por encima). Se probaron variantes de imágenes, fuentes y priorización; CSS inline empeoró y fue descartado. Codex propone registrar esa diferencia como optimización menor pendiente, sin bloquear el MVP local de feria, dado 97 de rendimiento, CLS 0 y bloqueo casi nulo. Es una propuesta explícita de viabilidad técnica, no una afirmación de cumplimiento. Confirma o rechaza el ajuste de aceptación; no inventes métricas. No se ha probado Android físico ni red de feria.

## Checks
Build y TypeScript pasan. 5 pruebas unitarias y 5 E2E pasan. Axe sin violaciones examinadas en rutas públicas/login y CRM. Persistencia entre procesos y respaldo/restauración probados. Privacidad conserva canal/plazo pendientes de datos del propietario; se preguntó una sola vez y no se publicará un canal inventado.

Entrega esperada: veredicto final honesto, evidencia de imágenes inspeccionadas y solo correcciones realmente indispensables para presentar el MVP. Si alguna captura no permite evaluar algo, indícalo; no confundas falta de hardware físico con fallo demostrado.
