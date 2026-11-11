# Revisión visual — Ronda 1

Revisor: Claude Code (dirección creativa), `claude-opus-5-5`, esfuerzo `xhigh`. Fecha: 11 noviembre 2026.
Referencia: `docs/design-system.md` y `docs/creative-direction.md` (criterios A1–A19, §9).
Alcance de escritura: solo este archivo. Codex aplica los cambios.

---

## 0. Veredicto

**NO ACEPTADO en ronda 1.** La base es sólida (tipografía, paleta, composición del hero, díptico, CRM limpio, presentación legible, copy sin afirmaciones prohibidas y presupuesto 3D muy holgado), pero hay **5 bloqueantes**:

1. **Logo con recuadro blanco** cuando la cabecera pasa sobre las secciones oscuras (A1).
2. **Z-fighting** en la calle de la maqueta, visible en el hero, en la presentación y horneado en los pósters.
3. **Iluminación lavada**: sin sombras visibles, sin cielo y sin progresión horaria. La maqueta no se lee premium (A19).
4. **Etapas 6 y 7 sin conexión ni puesta en marcha visibles**: rompe el recorrido narrativo exigido por el brief.
5. **LCP móvil de 2,9 s**, por encima del presupuesto de 2,5 s (A7).

Además, varios criterios **no se pueden verificar con las capturas entregadas** (errores reales del formulario, panel de éxito, foco de teclado, movimiento reducido, estado vacío del CRM). Se piden en §6.

Cambio aceptado respecto a la especificación: en **móvil, póster por defecto y activación voluntaria del 3D**. Está justificado por la medición (Lighthouse móvil 58 → 95) y lo doy por bueno. El *wordmark* sin recomposición en la cabecera también queda aceptado.

---

## 1. Evidencia inspeccionada

Método: inspección visual de cada PNG; recortes ampliados y muestreo de píxeles (scripts en el scratchpad, sin modificar el repositorio); lectura de `render-info.json`, `admin-axe.json`, `browser-errors.json` y de los JSON de Lighthouse. Para localizar las causas solo se leyó código (`src/components/solar-scene.tsx`, `src/app/globals.css`), sin ejecutar nada. No se accedió a `.env*`, contraseñas ni datos reales.

| Archivo | Tamaño | Qué verifiqué |
|---|---|---|
| `D01-hero.png` | 1440×900 | Jerarquía, H1, CTA, ventana 3D, anotación REF y control solar; z-fighting en la calle (recorte x 920–1440, y 640–900) |
| `desktop-hero.png` | 1440×900 | Captura anterior; equivalente al D01 |
| `M01-hero.png`, `mobile-hero.png` | 390×844 | H1 en 4 líneas, CTA sobre el pliegue (borde inferior ≈ 492 px), póster asomando desde y ≈ 580 |
| `M02-menu.png` | 390×844 | Menú desplegable sin velo ni CTA |
| `D-beneficios.png` | 1440×900 | Columna sticky, nota honesta, gráfico del día |
| `D-tecnologia.png`, `D-modulo-posterior.png` | 1440×900 | Cara frontal en 3D, cara posterior en póster («Activar vista 3D»); **recuadro del logo** (muestreo: fondo de cabecera `#F2EFE9` frente al recuadro `#FBF7F1`) |
| `M-tecnologia.png` | 390×844 | Recuadro del logo también en móvil; el módulo no aparece (scroll) |
| `D-etapa-1…8.png` | 1440×900 | Las 8 etapas, cámaras, superposiciones y navegador; z-fighting en la etapa 8 (recorte x 940–1400, y 620–880) |
| `M-etapa-1/5/8.png` | 390×844 | Canvas fijo (y 60–420), texto debajo sin solapes (min-height corregido ✔), superposiciones que tapan ≈ 35 % del canvas |
| `D-soluciones.png`, `M-soluciones.png` | — | Díptico y lista de Source/Services |
| `D-nosotros.png` | 1440×900 | Declaración + 5 verbos |
| `D-contacto.png`, `M-contacto.png`, `webkit-mobile-contact.png` | — | Formulario, ayudas y foco WebKit (anillo azul visible ✔) |
| `contact-errors.png` | 1440×900 | **No muestra errores**: muestra el estado «Enviando solicitud…» con el consentimiento sin marcar |
| `contact-success.png` | 1440×900 | **El panel de éxito queda fuera de vista**: solo se ve el borde inferior de la tarjeta |
| `admin-login.png` | 390×844 | Login con logo completo (sin recuadro sobre blanco ✔) |
| `admin-list-12.png` | 1440×900 | Métricas, filtros y tabla; filas visibles sin scroll ≈ 7,5 |
| `admin-detail.png`, `admin-delete.png` | 1440×900 | Cajón (parte inferior), notas, diálogo de eliminación, toast |
| `admin-mobile-list.png`, `admin-mobile-detail.png` | 390×844 | Densidad móvil; el toast tapa «Guardar nota» |
| `presentacion-1920.png`, `presentacion-instalacion.png` | 1920×1080 | Legibilidad, sello del logo y controles; z-fighting muy visible a este tamaño |
| `fallback-no-webgl.png` | 1440×900 | Póster con el mismo encuadre ✔; z-fighting horneado; control solar visible pero inútil |
| `reduced-motion.png` | 1920×1080 | Captura estática; muestra el **indicador de desarrollo de Next «1 Issue»** abajo a la izquierda |
| `render-info.json` | — | 23–46 llamadas de dibujo y 4,2–5,0 mil triángulos por etapa; sin errores |
| `admin-axe.json`, `browser-errors.json` | — | `[]` en ambos |
| `lighthouse-mobile.json` | — | 95/100/100; FCP 0,8 s; **LCP 2,9 s**; TBT 0 ms; CLS 0,001; 340 KiB en total (JS 150,6, fuentes 110,8, imágenes 57,9 KiB); 0 terceros |
| `lighthouse-desktop.json` | — | 100/100/100; LCP 0,6 s; TBT 0; CLS 0,009; 611 KiB (JS 422,5 KiB) |

Búsqueda de la lista de exclusión (§2 de la dirección creativa) en `src/lib/content.ts`, `home.tsx`, `presentation.tsx`, `lead-form.tsx` y `privacidad`: **0 coincidencias de copy** ✔.

---

## 2. Bloqueantes

### B1 — Recuadro blanco del logo sobre secciones oscuras (A1 ❌)
- **Evidencia**: `D-tecnologia.png` y `D-modulo-posterior.png` (cabecera, x 58–242, y 22–50) y `M-tecnologia.png` (x 25–185, y 15–38). Muestreo: el fondo de la cabecera es `#F2EFE9` y dentro de la caja del logo `#FBF7F1` (Δ ≈ 9 por canal, visible a simple vista). Sobre papel (`D01-hero`) ambos valen `#FBF7F0`, así que ahí funciona.
- **Causa**: `.site-header` usa `background: #fbf7f0f5` (96 % de opacidad) con `backdrop-filter`. Sobre la noche el fondo se agrisa, pero el `multiply` del *wordmark* se resuelve contra la capa de papel aislada.
- **Corrección**: cabecera **opaca** (`background: var(--color-paper-50)`). El blur puede quedarse o quitarse. Revisar también `.crm-header .wordmark` y cualquier otro `multiply`.
- **Aceptación**: en las cabeceras sobre Tecnología, el díptico de Services y el hero, los 4 píxeles fuera de las esquinas de la caja del logo coinciden con el fondo (±3 por canal).

### B2 — Z-fighting en la calle y la vereda
- **Evidencia**:
  - `D01-hero.png`: franjas rayadas en x 1120–1440, y 700–890 (recorte ampliado ×2: bandas horizontales claras sobre el asfalto).
  - `D-etapa-8.png`: patrón escalonado crema y gris en x 980–1380, y 640–800.
  - `presentacion-1920.png`: x 1150–1840, y 620–800 (muy evidente en pantalla de feria).
  - `fallback-no-webgl.png`: **horneado en el póster**.
- **Causa**: la losa del lote (`solar-scene.tsx:120`, `at [1, -0.23, 0]`, `size [23, 0.4, 21]`) tiene la cara superior en **y = −0,03**. La calle (`:276`, `at [1, -0.08, -11]`, alto 0,1) también tiene la cara superior en **y = −0,03**. Se solapan en z ∈ [−10,5, −8,85].
- **Corrección**:
  1. Que el lote termine en la vereda (z ≥ −6,8; p. ej., `size [23, 0.4, 17.3]` en `at [1, -0.23, 1.85]`) **o** bajar la calle a una cara superior en −0,08 con bordillo de 0,1.
  2. Regla general: ninguna pareja de caras horizontales solapadas a menos de 1 cm.
  3. Regenerar **todos** los pósters (hero, etapas, móviles).
- **Aceptación**: recortes ×2 de la calle en el hero, las etapas 1–8, la presentación y el póster de respaldo sin bandas ni dientes de sierra.

### B3 — Iluminación lavada: sin sombras, sin cielo y sin progresión del sol (A19 ❌)
- **Evidencia**:
  - Muestreo en `D-etapa-5.png`: la losa bajo el conjunto (960, 445) vale `#FAF0DD` y la losa abierta (700, 420) también `#FAF0DD`, así que **no hay sombra proyectada**.
  - Entre cielo (`#EDE0C9`), suelo (`#F5E5C8`) y muros (`#F8E1BF`) la diferencia de luminancia es ≤ 6.
  - Las etapas 1 y 8 tienen prácticamente el mismo cielo; solo cambian las ventanas.
  - El concepto «Amanecer en el valle» (el sol cruza de la mañana al atardecer) no se percibe.
- **Causa** (`solar-scene.tsx:437–476`): `ambientLight 0.6` + `hemisphereLight 1.1` + 2 `Lightformer` de 2 y 4 aplastan la direccional. El color de fondo y la niebla son `#e8ddc9` (crema), así que no hay cielo.
- **Corrección** (valores de partida):
  - Quitar `ambientLight`; `hemisphereLight` entre 0,35 y 0,5; `scene.environmentIntensity` ≈ 0,5.
  - Direccional entre 2,6 y 3,0 con sombras PCFSoft (2048 en escritorio, 1024 en móvil 3D), cámara de sombra de ±9 m y `bias −0.0005`.
  - **Cúpula de cielo en degradado** según la dirección creativa §5.5, con la niebla del color del horizonte.
  - **Tabla de sol por etapa** (§5.6): az/el de (75°, 8°) en la etapa 1 a (285°, 5°) en la 8. El color de la luz depende de la elevación.
- **Aceptación** (mediciones sobre las capturas):
  - La losa a la sombra del conjunto queda ≥ 18 % más oscura (luminancia) que la losa al sol (etapas 5 y 8).
  - Cénit del cielo frente al suelo: ΔL ≥ 25.
  - Muro iluminado frente a muro en sombra: ΔL ≥ 15.
  - El cielo de la etapa 1 (amanecer) y el de la 8 (atardecer) se distinguen en miniaturas de 200 px.

### B4 — Las etapas 6 y 7 no muestran la conexión ni la puesta en marcha (brief: producto → … → conexión → puesta en marcha)
- **Evidencia**:
  - `D-etapa-6.png`: el encuadre muestra el techo de teja y el portón. El inversor, las protecciones y el tablero **no aparecen**: están en la pared opuesta (x = 8,58), visibles solo en `D-etapa-8` (x 750–795, y 595–640). No hay flujo DC/AC visible ni etiquetas.
  - `D-etapa-7.png`: el conjunto sale de canto en el borde superior; no hay inversor, LED ni lista de comprobaciones. La mitad izquierda del canvas es una cuña crema vacía.
- **Corrección**:
  - Cámaras apuntando a la pared de equipos. Etapa 6: pos (16, 5,5, −7), objetivo (7,5, 3,2, −2). Etapa 7: pos (12,5, 2,2, −3,5), objetivo (8,6, 1,6, −1,6). Ajustar a la geometría real.
  - Etapa 6: cable continuo de 2–3 px, del conjunto al tablero; DC en `sun-400` y AC en `cell-400`. Etiquetas `aria-hidden` «Protecciones · Inversor · Tablero».
  - Etapa 7: lista HTML de 5 comprobaciones (Polaridad · Tensión · Continuidad · Puesta a tierra · Protecciones) y LED verde visible (r ≥ 0,05 m, emisivo, `toneMapped:false`).
- **Aceptación**: en las capturas de 1440 el inversor ocupa ≥ 60×60 px; el LED se distingue en la etapa 7; el cable se ve continuo en la etapa 6; lo mismo en los pósters móviles.

### B5 — LCP móvil de 2,9 s, por encima del presupuesto de 2,5 s (A7 ❌)
- **Evidencia** (`lighthouse-mobile.json`, simulado):
  - El elemento LCP es `section#inicio … img.scene-poster` (`/posters/stage-8-mobile.webp`, 22 KB, top 581 px, `fetchpriority=high`, no diferido).
  - Compiten con él en la ruta crítica:
    - **3 fuentes precargadas, 110,8 KiB**
    - **`/brand/wordmark.webp`, 23 KB** mostrado a 160×24 (Lighthouse estima 21 KB de ahorro)
    - CSS bloqueante de 7,4 KB (153 ms)
    - JS de 150,6 KiB (52 KiB sin usar)
- **Corrección**:
  1. Reexportar el *wordmark* a 400×60 a ≤ 6 KB (WebP calidad ≈ 80) más una variante 1×.
  2. Precargar solo Fraunces e Instrument Sans; Plex Mono sin precarga (`swap`).
  3. `<link rel="preload" as="image" imagesrcset imagesizes fetchpriority="high">` del póster **antes** de las precargas de fuentes.
  4. Evaluar CSS crítico en línea.
  5. Confirmar que el chunk 3D no se descarga en móvil hasta pulsar «Activar vista 3D».
- **Aceptación**: mediana de 3 ejecuciones de Lighthouse móvil con LCP ≤ 2,5 s. Sin acreditar dispositivos físicos ni la red de la feria.

---

## 3. Importantes

| # | Hallazgo (evidencia) | Corrección concreta |
|---|---|---|
| I1 | **Tracking del display demasiado cerrado**: glifos que se tocan en «Cochabamba» y «Que el sol de» (`D01-hero` y `fallback`, 96 px) y en «consumo y tu techo» (`presentacion-instalacion`). Causa: `h1,h2,h3 { letter-spacing: -0.025em }` con `opsz` automático a 96–144 | A partir de 64 px: `letter-spacing: -0.01em` y `font-variation-settings: "opsz" 72`; peso 520. Mantener −0,02em en H2/H3 por debajo de 48 px. Aceptación: ningún par de glifos en contacto en un recorte ×2 del H1 |
| I2 | **Ventanas naranjas a pleno día** en el hero, la etapa 8 y la presentación: el hero usa el material de la etapa 8 (`#d39e63`) | Hero y conversión con vidrio diurno `#3d5570`. Ventanas cálidas emisivas solo en la etapa 8 con cielo de atardecer (B3) |
| I3 | **Solapes de controles y anotaciones**: el botón «Ver versión estática» queda medio oculto bajo la tarjeta REF (`D-etapa-1…8`, y ≈ 770–795). En `D-tecnologia` la tarjeta REF tapa el 15 % inferior del módulo. El control segmentado empieza en x = 720 y el canvas en x = 748 | Apilar con 8 px de separación. En Tecnología, la tarjeta REF va arriba a la derecha fuera del módulo o bajo el canvas. Alinear los controles con el borde del canvas |
| I4 | **Móvil, Instalación**: REF (y 293–323) + «Activar vista 3D» (327–353) + navegador (362–410) cubren ≈ 35 % del canvas (y 60–420) (`M-etapa-1/5/8`) | Navegador **debajo** del canvas (fuera de la imagen, 48 px). Chip REF solo en las etapas 2 y 5, arriba a la izquierda. «Activar vista 3D» dentro de la fila del navegador. Aceptación: superposiciones ≤ 15 % del área del canvas |
| I5 | **La etapa 1 no muestra la evaluación** (sin flecha N, trayectoria solar ni zonas de sombra) y enseña «REF. 4 × 720 W» sin módulos en el techo | Anotaciones por etapa: E1 «Orientación · Sombras · Espacio disponible»; el chip REF solo a partir de E2 |
| I6 | **La teja parece una pérgola**: listones con huecos que dejan ver la base, con un trazo discontinuo arriba (`D-etapa-1/3/6`) | Base continua + hileras solapadas (perfil senoidal o medias cañas instanciadas) sin huecos, cara inferior más oscura y frontis en el alero |
| I7 | **El ladrillo visto parece una persiana** (solo juntas horizontales de alto contraste) | Aparejo con juntas verticales alternas, mortero más cercano al ladrillo (`#C99A7E`) y menos contraste |
| I8 | **El tanque toca el conjunto**: el riel atraviesa el tanque en `D-etapa-4` (x 1005–1075, y 310–410) y la esquina del módulo lo roza en `D-etapa-5` | Separación ≥ 0,8 m: tanque en (−3,6, 6,7, 3,4) o en la esquina SE. Sigue detrás del conjunto (sur), así no lo sombrea |
| I9 | **Realismo del módulo** (`D-tecnologia`, `D-modulo-posterior`): el frontal se ve como una rejilla plana sin brillo de vidrio ni línea de medias celdas; en el techo hay moiré de dobles líneas (recorte de `D-etapa-5`). La cara posterior casi no se distingue de la frontal | Valores de la dirección creativa §5.3. Tira `Lightformer` para una banda especular sobre el vidrio. Posterior con separaciones claras `#D9E1E8`, etiqueta blanca genérica, 2 cables con conectores y caja de conexiones. Quitar los busbars de la textura usada en la casa. Aceptación: frontal y posterior distinguibles en miniaturas en escala de grises de 200 px |
| I10 | **Formulario**: la ayuda «Teléfono con o sin +591. Atendemos en Cochabamba.» queda **bajo Zona** (`D-contacto`, `M-contacto`). El estado ocupado se desvanece (`button:disabled { opacity: .55 }`, `contact-errors`) | Ayuda bajo la etiqueta de Teléfono con `aria-describedby`. Con `aria-busy`, opacidad 1 + spinner + «Enviando…». El estilo apagado (`paper-200`/`ink-500`) queda solo para el deshabilitado real |
| I11 | **El menú móvil es un desplegable** sin velo ni CTA, con la página visible debajo (`M02-menu`) | Hoja de altura completa sobre `paper-50`, enlaces en Fraunces de 32 px numerados, CTA a todo el ancho, foco atrapado, Esc para cerrar y scroll del body bloqueado |
| I12 | **Densidad del CRM en escritorio**: ≈ 7,5 filas sin scroll (A17 pide ≥ 8). Filtros de 54 px con texto de 17 px. Búsqueda y Exportar en filas distintas. Faltan las columnas **Factura (Bs)** y **Canal**. «Recibido» solo muestra la fecha (las 12 filas dicen `11/11/2026`) | Una sola barra: búsqueda de 360 px · filtro segmentado de 40 px (14–15 px) · Exportar a la derecha. Franja de métricas ≤ 88 px. Tabla desde y ≤ 300 → ≥ 10 filas. Añadir Factura y Canal, y hora más tiempo relativo («14:32 · hace 2 h») |
| I13 | **Métricas incompletas**: solo 4 de 6 (faltan «No interesado» y «Últimos 7 días»); los filtros no muestran conteos | Las 6 métricas reales; conteos en los filtros; con 0 registros, ceros |
| I14 | **Densidad del CRM en móvil**: la primera fila empieza en y ≈ 715 de 844 (`admin-mobile-list`) | Métricas en una fila compacta (4 números, 56 px), Exportar en un menú y filtro con `select` → primera fila en y ≤ 380 |
| I15 | **El toast tapa acciones**: cubre «Guardar nota» (`admin-mobile-detail`) y filas (`admin-detail`). Aparece en todas las capturas del CRM | Se cierra a los 4 s; se coloca por encima de las acciones fijas; nunca encima del elemento con foco (2.4.11) |
| I16 | **El control «Mueve el sol» aparece en modo estático** sin efecto (`fallback-no-webgl`) | Ocultarlo en modo póster o hacer que cambie entre 3 pósters (mañana, mediodía y tarde) |
| I17 | **El indicador de Next «1 Issue»** aparece en `reduced-motion.png` (servidor de desarrollo con una incidencia activa) | Abrir y resolver la incidencia. Todas las capturas de aceptación deben salir del build de producción |
| I18 | **El título «Notas internas» del cajón** está en Fraunces de ≈ 34 px, demasiado grande para 540 px, y compite con el selector de estado | `h4` de 20 px en Instrument 600; el selector de estado es el elemento más destacado del cajón |

---

## 4. Pulido

| # | Hallazgo | Sugerencia |
|---|---|---|
| P1 | El subrayado del H1 es una línea recta de 2 px | 4–6 px con una ligera curva (arco solar) |
| P2 | El gráfico del día de Beneficios es solo un arco, con mucho vacío (`D-beneficios`, y 180–380) | Añadir la silueta de la casa y las marcas `AMANECER · MEDIODÍA · ATARDECER` |
| P3 | La cabecera mide 80 px (la especificación dice 72) y no hay indicador activo (punto `flame-400`) en la navegación | Alto de 72 px; *scrollspy* con `aria-current` |
| P4 | Falta «Baterías, cuando tu caso lo justifica» en la lista de Source (`D-soluciones`) | Añadirla (honestidad sobre el almacenamiento) |
| P5 | Falta la unión «+» del díptico | Círculo de 56 px sobre la costura |
| P6 | Huérfana en el H3 móvil «El / acompañamiento.» (`M-soluciones`) | H3 de 32 px en móvil o un texto más corto |
| P7 | En Nosotros, 5 verbos que repiten las etapas («Evaluamos…Acompañamos»); faltan los valores y la regla de calidad. «Ingeniería cercana» puede sugerir una firma de ingeniería registrada | Recuperar los puntos de calidad (Recepción, Diseño, Montaje, Pruebas, Entrega). Sustituir por «Acompañamiento técnico cercano» |
| P8 | El pie enlaza «Acceso del equipo» y muestra «Reducir movimiento: no» como texto | Valorar quitar el enlace al CRM en la build de feria. Estilo `role="switch"` visible |
| P9 | El sello del logo en presentación tiene un padding de ≈ 8 px | 12–16 px |
| P10 | El botón «Eliminar» del diálogo tiene contorno rojo | Peligro sólido (`danger-600`, texto blanco) |
| P11 | En el login, «Mostrar contraseña» no parece clicable | Casilla o botón con icono de ojo |
| P12 | El botón del menú móvil es solo un icono | Añadir el texto visible «Menú» |
| P13 | Los números del navegador de etapas miden ≈ 30×36 px | 40×40 px como mínimo |

---

## 5. Criterios de aceptación A1–A19

Leyenda: ✅ cumple · ⚠️ parcial · ❌ no cumple · ⏳ sin evidencia suficiente

| Criterio | Estado | Base |
|---|---|---|
| A1 Logo | ❌ | B1 (recuadro sobre la noche); en papel, el login y el sello de la presentación ✅ |
| A2 Contraste | ✅ (automático) | axe `[]` y Lighthouse a11y 100. Se mantiene la observación sobre el estado ocupado (I10) |
| A3 Hero escritorio | ⚠️ | H1 de 96 px, 4 líneas, CTA sin scroll y ventana ≈ 51 % ✅; cabecera de 80 px y lectura de la maqueta (B3) ❌ |
| A4 Hero móvil | ✅ (390) / ⏳ (360) | CTA con el borde inferior en ≈ 492 px; póster visible ≥ 120 px. Falta la captura a 360×800 |
| A5 Sin scroll horizontal | ⏳ | Lo informan las E2E (320–1920); visualmente solo a 390 |
| A6 Tipografía | ⚠️ | Cuerpo de 16–17 px, fuentes locales (110,8 KiB, 0 terceros) ✅; tracking (I1) y huérfana (P6) |
| A7 Rendimiento | ❌ | LCP móvil 2,9 s (B5). Escritorio LCP 0,6 s ✅; TBT 0 ✅; CLS ≤ 0,009 ✅; llamadas de dibujo 23–46 y ≈ 5 mil triángulos ✅. Tamaño del chunk 3D sin desglose ⏳ |
| A8 FPS | ⏳ / ❌ | Sin medición en hardware físico y **sin bajada automática de nivel por FPS** implementada (lo indica Codex). No se inventan cifras |
| A9 Respaldo | ⚠️ | Póster del hero con el mismo encuadre ✅; z-fighting horneado (B2) y control solar inútil (I16) ❌; Instalación sin WebGL en escritorio ⏳ |
| A10 Movimiento reducido | ⏳ | Una sola captura estática con el indicador de desarrollo; no demuestra la ausencia de movimiento |
| A11 Instalación | ❌ | Navegador 1–8 visible ✅; E6 y E7 no cuentan su paso (B4); E1 sin evaluación (I5); teclado ⏳ |
| A12 Disciplina visual | ⚠️ | Sin rejillas de tarjetas, degradado solo en CTA, 4 módulos sin logos ✅; colisión del tanque (I8) |
| A13 Foco | ⏳ | Solo el campo en WebKit ✅ |
| A14 Táctil | ⚠️ | Botones principales ≥ 44 ✅; navegador de etapas ≈ 30×36 (P13) |
| A15 Formulario | ⏳ | Las capturas de error y éxito no muestran esos estados. Doble envío cubierto por la E2E (clave idempotente) según Codex |
| A16 Copy | ✅ | Lista de exclusión: 0 coincidencias en el código de contenido; CTA con las dos etiquetas aprobadas |
| A17 CRM | ❌ | ≈ 7,5 filas (I12), métricas incompletas (I13); estado vacío ⏳; móvil sin overflow ✅ |
| A18 Presentación | ⚠️ | 1920 legible, cuerpo ≈ 32 px, controles completos ✅; solo 2 de 11 diapositivas; 1280×720 ⏳; z-fighting (B2) |
| A19 Escena | ❌ | B3, B4, I2, I6, I7 e I9 |

---

## 6. Capturas y pruebas que necesito para la ronda 2

Todas desde el **build de producción** (sin indicador de desarrollo), después de aplicar B1–B5 y **regenerar los pósters**:

1. **Escena**: `D01-hero`, `D-etapa-1…8`, `M01-hero`, `M-etapa-1/5/8`, `presentacion-1920`, `presentacion-instalacion` y `fallback-no-webgl`. Además, un recorte ×2 de la calle en el hero y en la etapa 8.
2. **Inicio de cada sección** (scroll = alto de la cabecera): Beneficios (fila 01), Tecnología (H2 + silueta de serranía), Soluciones (H2 + los 3 tabs de modalidades), Nosotros y Contacto.
3. **Formulario**: errores reales (campos vacíos y consentimiento sin marcar) con el resumen enfocado; panel de éxito visible; las mismas dos en móvil.
4. **Conversión** tras la etapa 8, en escritorio y móvil.
5. **CRM**:
   - Parte superior del cajón (estado, Llamar, WhatsApp, Correo) en escritorio y móvil.
   - Estado vacío con 0 registros.
   - «Sin resultados».
   - La lista tras I12–I14.
6. **Foco visible** (Tab): CTA del hero, un enlace de navegación, el navegador de etapas, un campo, la casilla y el cierre del cajón.
7. **Anchos**: 360×800 (hero, etapa 5, formulario), 320 (hero y formulario) y zoom al 200 % a 1280 (hero y formulario).
8. **Sin WebGL en escritorio**: Instalación etapa 4 y Tecnología posterior.
9. **Movimiento reducido**: dos capturas antes y después de cambiar de etapa, más el `getComputedStyle(...).transitionDuration` de un elemento con aparición, y la confirmación de que la cámara cambia por corte.
10. **Presentación**: diapositivas 4 (Tecnología) y 10 (CTA/kiosco), y 1280×720.
11. **Lighthouse móvil** ×3 (mediana) + desglose del tamaño del chunk 3D (gz).

---

## 7. Lo que conviene conservar

- **Composición del hero**: columna editorial + ventana 3D a sangre, CTA amanecer con contraste correcto y ficha en mono. En móvil, el CTA queda sobre el pliegue.
- **Paleta y tipografía** aplicadas con disciplina; la nota honesta sobre cortes está bien resuelta.
- **Díptico Source/Services**: el contraste papel/noche se lee premium.
- **Presentación**: escala, sello blanco del logo y barra de controles completa.
- **Etapas 4 y 5** en escritorio: anclajes, rieles y los 4 módulos se leen bien (más allá de la iluminación).
- **Presupuesto 3D**: muy holgado (23–46 llamadas, ≈ 5 mil triángulos). **Hay margen para añadir detalle** donde importa (teja, módulo, inversor) sin salir de los presupuestos.
- **Copy**: limpio de afirmaciones prohibidas.
- **Calidad técnica**: CLS ≈ 0, TBT 0 y 0 peticiones a terceros.
- **Móvil**: póster por defecto con 3D voluntario. Aceptado.
