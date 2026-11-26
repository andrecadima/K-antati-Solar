> Iteración experimental: ver [Primera luz](cinematic/implementation.md), [dirección creativa](cinematic/creative-direction.md) y [sistema de diseño](cinematic/design-system.md). El texto siguiente documenta el baseline preservado.

# Pruebas y evidencias
## Estrategia
Vitest valida entradas y CSV; comprueba persistencia entre procesos y respaldo/restauración en directorio temporal. Playwright levanta un servidor Next separado (puerto 3101, .next-test y SQLite de pruebas), sin credenciales ni datos del entorno de demostración.

Los recorridos cubren: rechazo de acceso a datos/CSV sin sesión; origen no permitido; consentimiento; registro con repetición de clave idempotente; login; recarga persistente; actualización de estado, nota y datos; CSV; eliminación; logout; formulario público y confirmación; ancho 320/360/390/768/1080/1440/1920; presentación por teclado. Axe revisa web, login, privacidad y presentación. Revisión adicional de CRM con 12 registros sintéticos en data/visual.sqlite, independiente de la base de demostración.

## Resultados locales observados
- TypeScript sin errores y build de producción exitoso; hubo correcciones previas de formato ICO y trazado de filesystem, ya resueltas.
- 5 pruebas unitarias pasan, incluido respaldo/restauración y persistencia entre procesos.
- 4 pruebas E2E pasan en Chrome. Se repiten las afectadas tras cambios finales.
- Axe: cero violaciones en rutas examinadas y CRM con 12 registros sintéticos.
- Smoke WebKit 27.2 móvil: sin overflow a 390px, formulario rellenable, avance de presentación correcto. No equivale a una prueba completa en iPhone físico.
- Capturas reales: output/qa/; incluye ocho etapas, escritorio/móvil, CRM/detalle/eliminación, presentación, movimiento reducido y WebGL desactivado.
- Capturas públicas registraron cero errores JS no capturados.
- Fuentes locales: ~109,5 KB. Pósters WebP principales: 25–71 KB; variantes móviles disponibles.
- Escena instanciada: 28–46 draw calls de casa y ~4,5–5 mil triángulos en medición desde su ruta de póster. Distintos encuadres pueden omitir objetos por culling.

## Rendimiento
Informes Lighthouse en output/qa/lighthouse-mobile.json y lighthouse-desktop.json, contra build de producción servido localmente en puerto 3102.
Medición de escritorio observada: rendimiento 100, accesibilidad 99 y buenas prácticas 96; LCP 0,7s, TBT 0ms. Tras la medición se corrigieron favicon y orden de encabezados.
Primera medición móvil con 3D inmediato: 58. Se corrigió cargando póster por defecto en móvil y permitiendo activar 3D. Segunda medición: rendimiento 95, accesibilidad 100, buenas prácticas 100; LCP 2,9s, TBT 0ms y CLS 0. La meta estricta LCP ≤2,5s aún requiere comprobar la optimización final de srcset/prioridad. No se extrapolan estas cifras a Android físico ni conectividad de feria.

## Revisión pendiente
Claude debe inspeccionar capturas reales y devolver correcciones antes de aceptación final. No se ha ejecutado CI remoto ni despliegue. No se declara conformidad WCAG completa por un análisis automático ni medición de FPS/GPU sobre dispositivos físicos.

## Cierre de la ronda de implementación
La ejecución final de npm run test:e2e compiló producción y completó los 4 tests en 5,5 s. Se cambió el webServer de Playwright de next dev a next start: los procesos de desarrollo concurrentes mostraban recargas que invalidaban los locators. La base/puerto/credenciales de test siguen aislados.
La última medición móvil conserva rendimiento 95, accesibilidad 100, buenas prácticas 100, LCP 2,9 s y TBT 0. El presupuesto LCP de 2,5 s no se declara cumplido. El rendimiento se midió localmente y no acredita equipos de feria.

## Ronda 2
Se aplicó la revisión de Claude documentada en visual-review.md. Las nuevas capturas deben provenir del servidor de producción 3102 y estar en output/qa/round2. La ruta de generación procedural permanece solo en desarrollo; sus activos se regeneraron para las etapas 1–9 y las dos caras del módulo.

Se añadió preparación opcional de la fuente Fraunces: conserva el conjunto latino y los valores de variación usados (wght 500–600, opsz 9–72), sin cambiar las familias. Script scripts/optimize-font.py; requiere fonttools/brotli únicamente para regenerar activos. Se mantiene OFL. Plex Mono se carga después de los recursos críticos; AVIF con respaldo WebP para el hero.

## Último cierre de implementación
Build y TypeScript pasan; 5 unitarias y la suite completa de 5 E2E pasan. Se agregó prueba de guía móvil (teclado, texto debajo de la escena fija y activación 3D).
Capturas definitivas en output/qa/round2. Form-evidence confirma foco y estados reales; extra-evidence confirma chunk incremental 277956 B gzip y cambios de cámara por corte con movimiento reducido. Renderer-profile mide 59,88 FPS de mediana en Chrome headless sobre Apple M5 Pro, sin acreditar Android ni equipo de feria.
Tres Lighthouse móviles: 97/100/100, mediana LCP 2532,99 ms, bloqueo ~1 ms y CLS 0. La meta estricta de 2500 ms queda excedida en 33 ms; se solicita acuerdo de aceptación técnica como mejora menor pendiente. No se falsea el cumplimiento.
La opción experimental inlineCss fue probada y descartada porque empeoró el LCP. La implementación conserva CSS cacheable y prioriza el póster mediante Link HTTP. Rango final de Fraunces preparado: wght 520–560, opsz 9–72, con conjunto latino y funciones tipográficas usadas.
