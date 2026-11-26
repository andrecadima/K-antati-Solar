# Dirección creativa — «Primera luz»
K’antati Solar · iteración experimental Cinematic Minimalism · 11 nov 2026 · Claude (dirección creativa)
Complementa: `design-system.md` (tokens/componentes) y `asset-plan.md` (imágenes, Higgsfield, pósters).

## 1. Concepto
**La página es una mañana en Cochabamba.** El sol toca una casa como la tuya (hero), ilumina el módulo (tecnología), sube mientras el sistema se instala (seis etapas 3D), acompaña el trabajo del equipo (servicios) y cae al atardecer cuando te invitamos a dar el siguiente paso (contacto).

La luz es el reloj narrativo y también la paleta: el naranja/amarillo de la marca aparece como **luz solar** (CTA, filetes, el punto del arco solar) y el azul como **celda y cielo** (módulos, foco, superficies nocturnas). La base es mineral y arquitectónica: cal, losa de hormigón y noche andina. Nada de verdes eco, hojas, rayos, neón, glassmorphism ni rejillas de tarjetas SaaS.

Tono: sereno, preciso, cercano. Frases cortas, segunda persona («tu casa»), sin superlativos ni promesas de ahorro.

## 2. Lectura de la referencia (Northline Atelier) — principios, no copia
Analizado el HTML y el CSS reales de la página, más la captura `reference-desktop.png`.

| Observado en la referencia | Qué tomamos (principio) | Qué NO hacemos |
|---|---|---|
| Hero de 480vh con vídeo controlado por scroll (de solar vacío a casa) y textos fijos (sticky) | Un solo relato visual sostenido con encuadre fijo (sticky) y scroll nativo | No usamos vídeo en el hero; nuestro relato sostenido es la **instalación 3D**, no la portada |
| Imagen desaturada (`saturate .72`, `brightness .66`) más viñeta radial | Grado contenido; texto sobre degradados (scrim), sin blur | No oscurecemos el 34 % de la foto: el scrim es direccional y deja la casa limpia |
| Serif display enorme, tracking −0.075em, interlineado 0.85 | Serif editorial grande en el tercio inferior izquierdo | Fraunces con tracking moderado (−0.025em) e interlineado 0.98; nada de compresión extrema |
| Microetiquetas de 9–10 px en mayúsculas | Etiquetas mono de índice («03 — 06») | Mínimo 12 px y contraste AA |
| Alternancia oscuro/claro, filetes de 1 px, índice 01/04 | Ritmo de superficies y filetes; índice de capítulo | Paleta propia: noche azulada (no carbón neutro), cal cálida, losa |
| Lista de proyectos con imagen al pasar el cursor | — | Sin cartera inventada; la única «obra» es la 3D ilustrativa |
| Preloader de pantalla completa | — | Sin preloader: perjudica el LCP |
| Imágenes con esquina recortada (`clip-path`) | — | Rectángulos limpios; nuestro motivo es el **arco solar** (deriva del sol del logo) |

## 3. Dirección de arte fotográfica (vale para Higgsfield y para la 3D)
- **Arquitectura:** vivienda unifamiliar contemporánea y modesta del valle, de dos plantas como máximo. Losa de hormigón plana con parapeto bajo; revoque de cal blanco cálido combinado con un volumen de ladrillo visto rojo; carpintería oscura de aluminio; volumen lateral de una planta con teja colonial de arcilla; tanque de agua negro sobre la losa; muro y reja a la calle; un molle. No es mansión, ni vidrio de lujo, ni minimalismo nórdico.
- **Hora y luz:** primera luz de la mañana (unos 30–45 min después del amanecer). Sol bajo y cálido desde el este, que roza fachada y parapeto; sombras largas y frías. Cielo de altura (unos 2 550 m), limpio, en degradado de marfil cálido en el horizonte a azul profundo arriba. Sin disco solar ni lens flare.
- **Atmósfera:** bruma ligera del valle; montañas lejanas desaturadas. Calma, sin personas en el hero.
- **Grado:** natural y apagado (saturación aproximada de −15 %), luces cálidas y sombras frías, negros levantados, grano fino. El naranja de marca debe existir en la luz, nunca como filtro.
- **Cámara:** lente de 35 mm (hero) o 50 mm (editorial), verticales corregidas (fotografía arquitectónica), punto de vista ligeramente elevado (altura de una segunda planta vecina). La casa ocupa el **tercio derecho**; el cielo y la sombra del primer plano izquierdo reservan espacio para el titular.
- **Honestidad:** toda imagen generada lleva la leyenda «Imagen conceptual». No se presenta como obra ejecutada de K’antati. No mostramos detalles de montaje ni eléctricos en IA: esa precisión pertenece a la 3D.
- **Continuidad:** la casa de la foto y la 3D comparten la tipología (losa, parapeto, ladrillo visto, garaje de teja, tanque), así que el salto del hero a la instalación se lee como la misma historia.

## 4. Estructura y ritmo de la página
| # | Sección (id) | Superficie | Imagen | Momento de luz |
|---|---|---|---|---|
| 01 | Hero `#inicio` | Oscura (foto) | `hero-panorama` (Higgsfield) | Primera luz |
| 02 | Tecnología `#tecnologia` | Cal (clara) | Módulo 3D existente | Luz rasante |
| 03 | Instalación `#instalacion` | Noche + escena 3D a pantalla completa | Seis estados 3D | Mañana → tarde dorada |
| 04 | Servicios `#servicios` | Cal | `services-editorial` (Higgsfield) | Media mañana |
| 05 | Nosotros `#nosotros` | Losa (clara alternativa) | Ninguna: pausa tipográfica | — |
| 06 | Contacto `#contacto` | Noche (crepúsculo) | Ninguna; formulario sobre panel de cal | Atardecer |

La navegación mínima tiene tres elementos:
- a la izquierda, el wordmark oficial (`/brand/wordmark.webp`, 22 px de alto en escritorio y 18 px en móvil; colores originales, sin redibujarlo);
- a la derecha, «Asesoramiento ↗» (enlaza a `#contacto`);
- y un botón «Menú».

El menú abre una capa nocturna a pantalla completa con Tecnología · Instalación · Servicios · Nosotros · Contacto · Modo presentación. Sobre el hero, la barra es transparente; después del hero pasa a noche sólida (sin blur), así el wordmark siempre queda sobre fondo oscuro.

## 5. Guion de textos (español, definitivo para la implementación)
**Hero**
- Etiqueta: `COCHABAMBA · ENERGÍA SOLAR RESIDENCIAL`
- H1: **El futuro de tu hogar comienza con el sol.**
- Subtítulo: Soluciones de energía solar para viviendas en Cochabamba.
- CTA: **Solicitar asesoramiento ↗** → `#contacto`
- Indicador de scroll (abajo a la izquierda): `DESLIZA` con una línea de 32 px → `#tecnologia`
- Abajo a la derecha: `01 / 06` y debajo, en pequeño, `Imagen conceptual` (o `Representación ilustrativa` si se usa el póster 3D provisional).

**02 Tecnología**
- H2: Un módulo. Dos caras al sol.
- Texto: Celdas tipo N y cara posterior bifacial: el módulo capta la luz directa y también parte de la luz reflejada.
- Filas de datos (mono | sans):
  - `720 W` | Potencia nominal en condiciones estándar de prueba.
  - `N-Type` | Celdas tipo N.
  - `Bifacial` | Capta luz por ambas caras; su aporte depende de la instalación.
- Conmutador: `Cara frontal` / `Cara posterior`
- Nota: Referencia ilustrativa: Bluesun N-Type bifacial de 720 W. La producción real varía con la luz, la temperatura y la orientación. Modelo y ficha técnica definitivos según evaluación.
- Franja de sistema: `Módulos → Protecciones → Inversor → Tablero de tu casa`

**03 Instalación**
- H2: Así llega la energía solar a tu techo.
- Texto: Seis momentos de una instalación, de la casa como está hoy al sistema en marcha.
- Enlace: `Saltar instalación ↓` (→ `#servicios`). Nota: Representación ilustrativa. Cada etapa la realiza personal técnico.

| Etapa | Título | Microtexto (≤ 90 caracteres) |
|---|---|---|
| 1 | Tu casa, como está hoy. | Partimos de tu vivienda real: su techo, su consumo y su entorno. |
| 2 | Primero, el techo. | Medimos el espacio útil, la orientación, la inclinación y las sombras. |
| 3 | Una base firme. | Anclajes fijados a la estructura resistente y rieles alineados. |
| 4 | Los módulos, uno a uno. | Cada módulo se asegura a los rieles con su sistema de fijación. |
| 5 | Conexión y protecciones. | Cableado, protecciones, puesta a tierra e inversor, hasta tu tablero. |
| 6 | Sistema en marcha. | Probamos antes de energizar y te explicamos cómo funciona. |

- Cierre: «¿Quieres saber qué necesita tu casa?» + botón **Solicitar asesoramiento**.

**04 Servicios**
- H2: Un solo equipo, de la evaluación al soporte.
- Filas (verbo en Fraunces | línea):
  - **Evaluamos** | Tu consumo, tu techo, la orientación y las sombras.
  - **Diseñamos** | La potencia, los equipos y la ubicación de cada módulo.
  - **Instalamos** | Estructura, módulos y conexión, con pruebas antes de encender.
  - **Acompañamos** | Te explicamos tu sistema y seguimos con mantenimiento y soporte.
- Banda «Equipos y servicio, en una sola propuesta.», en dos columnas:
  - **Equipos:** Módulos fotovoltaicos · Inversores · Estructuras de soporte · Cableado y protecciones · Baterías, cuando tu caso lo justifica.
  - **Servicio:** Asesoramiento y evaluación técnica · Diseño y dimensionamiento · Transporte e instalación · Pruebas y puesta en marcha · Mantenimiento y soporte.
- Nota: reutilizar `cutNote` de `src/lib/content.ts`, sin cambios.
- Pie de imagen: `Imagen conceptual`.

**05 Nosotros**
- H2: Energía solar pensada para las casas de Cochabamba.
- Somos K’antati Solar. Unimos equipos fotovoltaicos y acompañamiento técnico para viviendas unifamiliares de hasta dos plantas.
- Nuestro trabajo empieza entendiendo tu hogar: evaluamos primero y proponemos después.
- Sin años, sin obras, sin cifras, sin equipo nombrado y sin significado inventado del nombre.

**06 Contacto**
- H2: **Tu hogar puede dar el siguiente paso.**
- Texto: Déjanos tus datos y te contactamos para coordinar el asesoramiento y la evaluación de tu vivienda.
- Pasos (mono 01–03): Recibimos tu solicitud. / Te contactamos por el canal que prefieras. / Coordinamos la evaluación de tu techo y tu consumo.
- Alcance: Atendemos viviendas unifamiliares de hasta dos plantas en Cochabamba.
- `LeadForm` íntegro: mismos campos, validación, idempotencia y API; solo se cambia el estilo.

**Pie:** wordmark · «Energía solar residencial en Cochabamba» · Privacidad · Modo presentación · © 2026 K’antati Solar.

## 6. Hero — composición
- **Escritorio (≥ 1080 px):** foto a sangre, `100svh`, `object-fit: cover`, `object-position: 68% 55%` (la casa a la derecha).
  - Bloque de texto entre las columnas 1 y 7, anclado abajo (`padding-bottom: clamp(96px, 15vh, 160px)`). Secuencia: etiqueta → 24 px → H1 (máx. 13ch) → 28 px → subtítulo → 40 px → CTA.
  - Pie a 28 px del borde: indicador de scroll a la izquierda, índice a la derecha.
- **Móvil (< 768 px):** recorte vertical 9:16 dedicado (ver `asset-plan.md`), casa en la mitad superior. Texto abajo con márgenes de 20 px, H1 ≈ 44 px y CTA a ancho completo de 52 px. La barra muestra wordmark + Menú.
- **Scrims** (sin blur): ver `--cx-scrim-*` en `design-system.md`.
- **Entrada:**
  - la imagen va de `scale(1.04)` a 1 en 1600 ms;
  - las líneas de texto aparecen con fade-up de 12 px, escalonadas 80 ms;
  - la línea del indicador de scroll recorre un punto de 6 px en 2,4 s, en bucle.
  - Con movimiento reducido: todo estático.
- **LCP:** la imagen del hero se precarga con `fetchpriority="high"`. Sin preloader ni vídeo.

## 7. Instalación — especificación narrativa (centro de la experiencia)
**Mecánica:** scroll NATIVO. Sin hijacking, sin `scroll-snap` obligatorio, sin bloquear la rueda ni el gesto táctil.

La sección contiene:
- una **escena fija** (sticky, `top: 0; height: 100svh`) con el canvas a sangre;
- seis `<article id="etapa-N">` en el flujo normal, de al menos `100svh` cada uno, que pasan por encima.

La etapa activa la decide un IntersectionObserver con `rootMargin: "-45% 0px -54% 0px"`.

El progreso local se calcula como `p = clamp((0.55·vh − rect.top) / rect.height, 0, 1)`:
- en las subanimaciones, la geometría se deriva de `p` (es determinista hacia delante y hacia atrás);
- la cámara no se arrastra con el scroll: se amortigua hacia el keyframe de la etapa con `λ = 3.2` (`1 − e^(−3.2·dt)`, ≈ 0,9 s al 95 %).

**Capas** (de abajo arriba):
0. fondo noche;
1. canvas, o póster si no hay WebGL;
2. scrim izquierdo `--cx-scrim-stage`;
3. artículos de texto (columnas 1–5 en escritorio; bloque centrado al 58 % de la altura);
4. carril de etapas abajo a la derecha: `ETAPA 4 / 6` + arco solar con punto de progreso, y seis marcas que son `<a href="#etapa-N">`;
5. barra de navegación.

**Encuadre:** la casa se desplaza a la derecha mediante `camera.filmOffset ≈ −6` (desplazamiento óptico de ≈ 17 % del ancho, como un objetivo descentrable) en ≥ 1080 px; `0` en pantallas menores. El valor exacto se ajusta con la captura.

**Keyframes** en coordenadas de `solar-scene.tsx` (casa en el origen, calle hacia −z, garaje en +x). Convención de sol en la escena: −z = norte, +x = este; az se mide desde el norte hacia el este; dirección = `(sin az·cos el, sin el, −cos az·cos el)`.

| Etapa | Cámara pos | Objetivo | fov | Sol az/el, color | Geometría visible / subanimación por `p` |
|---|---|---|---|---|---|
| 1 Casa vacía | [19, 11, −27] | [1, 3.2, 0] | 34 | 70°/12°, `#FFD2A1` | Casa base sin sistema. Encuadre establecido, cámara más baja que la actual (menos isométrica). |
| 2 Techo/zona | [9, 15, −12] | [0, 6.2, 0.3] | 34 | 65°/24° | **Sustituir** los paneles fantasma flotantes por un rectángulo de zona útil sobre la losa: contorno de 1 px `#FDBE17` + relleno al 8 %, que entra con opacidad en p 0.05–0.35. Opcional: franja de sombra del tanque marcada en `#2A93E2` al 12 %. |
| 3 Estructuras | [7.5, 10.5, −9.5] | [0, 6.5, 0.3] | 32 | 58°/36° | Los anclajes aparecen con `scale.y` de 0 a 1 en p 0–0.3 (escalonados 0.04); los rieles se deslizan en x en p 0.25–0.55. |
| 4 Módulos | [8.5, 11.5, −11] | [0, 6.8, 0.3] | 32 | 45°/48°, `#FFF1DE` | El módulo k (0–3) desciende 0,8 m hasta el riel, empieza en `p = 0.08 + 0.14k`, dura 0.22 con ease-out; en p ≥ 0.7 los cuatro están asentados. |
| 5 Conexión | [15.5, 5.2, −8] | [7.6, 3.0, −2.2] | 36 | 25°/56° | Se dibuja DC (`#FDBE17`, dash-offset) en p 0.05–0.45; las cajas de protección DC/inversor/AC aparecen en p 0.3–0.5; AC (`#2A93E2`) en p 0.45–0.7; tierra (verde-amarillo normativo, discontinua) en p 0.6–0.8. |
| 6 Sistema completo | [21, 9, −28] | [1, 3.6, 0] | 34 | 290°/22°, `#FFC48A` | Sistema entero; el LED de estado se enciende en p ≥ 0.2; tarde dorada y plano general amplio. |

**Plausibilidad técnica** (corregir en la 3D, sin dramatizar):
- La recorrida DC va en conducto: desde el arreglo, a lo largo del parapeto, baja por la fachada en tubo y llega a la caja de protección DC (seccionador/fusibles/DPS). Después: inversor → protección AC → tablero de la vivienda.
- Puesta a tierra de marcos y rieles.
- Inclinación del arreglo ≈ 15° (la actual, −0.26 rad).
- Hoy los módulos miran hacia −z: en la escena, la calle es el **norte** (correcto para unos 17° S). Por eso no hay que rotular ni presentar las montañas del fondo (+z) como el Tunari.
- No mostrar baterías.

**Grado 3D** (cambios de Codex):
- tone mapping AgX (o ACES) con exposición ≈ 0.95;
- niebla exponencial con el color del horizonte (densidad ≈ 0.008);
- cielo en degradado `#3F78A8 → #E6D3BC` por la mañana y `#263E69 → #EEAD83` en la etapa 6 si se usa atardecer;
- sustituir los tres conos de montaña por una sola silueta baja y ancha (`#A9B0B8`), fundida con la niebla;
- jacarandá desaturado a `#8A78A6`.

Sin animación continua; render a demanda.

**Móvil (< 768 px):**
- escena fija de `58svh` arriba con **pósters** 4:5 por etapa (fundido de 240 ms) y artículos de al menos `70svh` debajo sobre fondo noche;
- WebGL solo con el botón existente «Activar 3D» de `scene-shell.tsx`;
- carril reducido a `ETAPA N / 6`.

**Movimiento reducido:** cortes de cámara, módulos ya colocados, sin trazos progresivos, fundidos instantáneos.

**Sin WebGL / sin JS / `saveData`:** cada artículo incluye su `<img>` de póster en línea (visible en móvil, sin JS o sin WebGL); con JS + WebGL en escritorio se ocultan y aparece la escena fija. El contenido se lee entero sin animación.

## 8. Tecnología, Servicios, Nosotros, Contacto — composición
- **Tecnología (cal):**
  - Columnas 1–5 de texto: H2, texto, tres filas de datos con filete superior de 1 px, nota.
  - Columnas 7–12: lienzo del módulo 4:5 sobre fondo `--cx-losa-100`.
  - Cambio necesario: en modo producto, el color de borrado del canvas pasa de noche a losa. Luz rasante cálida desde la izquierda y relleno frío.
  - Cámara contenida: frontal en 3/4 y giro de 180° solo al conmutar (900 ms, amortiguado); sin autorrotación, zoom ni órbita libre.
  - Franja de sistema en una línea mono debajo.
- **Servicios (cal):**
  - Figura 4:5 en las columnas 1–5 (pie en mono debajo).
  - Columnas 7–12: H2 + cuatro filas: número mono, verbo en Fraunces de 32–40 px y línea descriptiva alineada a la derecha. Cada fila con filete de 1 px; sin tarjetas.
  - Debajo, la banda Equipos | Servicio en dos columnas a sangre de contenedor, con filetes; `cutNote` en small.
- **Nosotros (losa):**
  - H2 grande en las columnas 1–9; dos párrafos en las columnas 7–12, desplazados.
  - El sello (`/brand/mark.webp`) a 40 px, solo como firma al pie de la sección.
- **Contacto (noche → crepúsculo):**
  - Columnas 1–5: H2 display, texto, pasos y alcance.
  - Columnas 7–12: `LeadForm` sobre un panel `--cx-cal-50` sólido, con 32–40 px de relleno y radio de 2 px.
  - Fondo: degradado noche con una banda cálida de 1 px en el horizonte (`--cx-sol-300` al 50 %) a 12 % del borde inferior. Sin brillo difuso.

## 9. Modo presentación — cinco capítulos (`/presentacion`)
| Capítulo | Contenido | Pasos internos |
|---|---|---|
| 01 Intro | Imagen del hero a sangre + H1 + subtítulo | 1 |
| 02 Tecnología | Módulo (3D o póster) + tres filas de datos; frontal → posterior | 2 |
| 03 Instalación | Escena con las seis etapas; título + microtexto por etapa | 6 |
| 04 Servicios | Imagen editorial + cuatro verbos | 1 |
| 05 Contacto | «Tu hogar puede dar el siguiente paso.» + `Abrir formulario` (LeadForm en modo kiosko existente) | 1 |

Controles discretos en la barra inferior:
- a la izquierda, el sello de 24 px;
- en el centro, `03 · Instalación — 4/6`;
- a la derecha, botones ← → de 44 px, pantalla completa y salir.

Se atenúan al 0 % tras 3 s de inactividad. Siempre son visibles con foco de teclado, puntero o toque; con movimiento reducido no se atenúan.

Teclado:
- → / PageDown / Espacio: avanza el paso interno y luego el capítulo; ← / PageUp: retrocede.
- Inicio / Fin.
- `1`–`5`: salta al capítulo.
- `F`: pantalla completa.
- `Esc`: salir (existente).

Deslizar en táctil. Transición entre capítulos: fundido de 400 ms (instantáneo con movimiento reducido).

## 10. Reglas de honestidad (aplican a todo)
- No inventar empresa, historia, cartera, ahorro, precio, garantía, certificación, contacto ni dirección.
- 720 W es potencia **nominal**. 2,88 kWp aparece solo como referencia ilustrativa en la nota técnica si Codex la conserva, nunca como producción.
- Las imágenes de IA son «Imagen conceptual»; la 3D es «Representación ilustrativa».
- No prometer energía durante cortes (`cutNote`).
- Ningún rendimiento (LCP, FPS, peso) se declara sin medición real en la revisión.
