# Sistema de diseño — Cinematic Minimalism («Primera luz»)
Tokens y componentes implementables para Codex. Prefijo `--cx-`: conviven con `tokens.css` sin pisarlo. Concepto y textos en `creative-direction.md`.

## 1. Tokens
```css
:root {
  /* Base mineral */
  --cx-noche-950: #08121f;   /* superficie oscura principal (azul de marca, no carbón) */
  --cx-noche-900: #0b1829;
  --cx-noche-800: #10233a;
  --cx-cal-50:   #f4f0e9;    /* fondo claro: revoque de cal */
  --cx-cal-100:  #ece6dc;
  --cx-losa-100: #e6e0d6;    /* superficie clara alternativa: losa */
  --cx-losa-300: #c9c1b4;
  --cx-tinta-900: #17140f;   /* texto principal sobre claro (16.2:1 en cal-50) */
  --cx-grafito-600: #5c564f; /* texto secundario sobre claro (6.4:1) */
  --cx-borde-campo: #8a8278; /* borde de input (3.8:1 sobre blanco) */
  /* Marca como luz */
  --cx-sol-500: #f4520a;     /* CTA, filetes activos (texto tinta encima: 5.3:1) */
  --cx-sol-400: #ff790c;
  --cx-sol-300: #fdbe17;     /* hover CTA, punto del arco, foco sobre oscuro */
  --cx-sol-texto: #8f2e05;   /* naranja para texto pequeño sobre claro (7.2:1) */
  --cx-celda-500: #2679bd;
  --cx-celda-400: #2a93e2;
  --cx-celda-700: #1559a0;   /* anillo de foco sobre claro (6.2:1) */
  --cx-error: #b42318;
  /* Texto sobre oscuro */
  --cx-on-dark-1: #f4f0e9;                 /* 16.6:1 */
  --cx-on-dark-2: rgb(244 240 233 / 0.72); /* ≈ 8.9:1 */
  --cx-on-dark-3: rgb(244 240 233 / 0.56); /* ≈ 5.6:1, solo etiquetas */
  /* Filetes */
  --cx-line-light: rgb(23 20 15 / 0.16);
  --cx-line-dark: rgb(244 240 233 / 0.16);
  /* Scrims: sin blur, siempre degradados direccionales */
  --cx-scrim-hero:
    linear-gradient(180deg, rgb(8 18 31 / .38) 0%, rgb(8 18 31 / 0) 16%),
    linear-gradient(90deg, rgb(8 18 31 / .62) 0%, rgb(8 18 31 / .28) 42%, rgb(8 18 31 / 0) 66%),
    linear-gradient(0deg, rgb(8 18 31 / .55) 0%, rgb(8 18 31 / 0) 38%);
  --cx-scrim-hero-mobile:
    linear-gradient(180deg, rgb(8 18 31 / .40) 0%, rgb(8 18 31 / 0) 14%),
    linear-gradient(0deg, rgb(8 18 31 / .88) 0%, rgb(8 18 31 / .55) 42%, rgb(8 18 31 / 0) 70%);
  --cx-scrim-stage: linear-gradient(90deg, rgb(8 18 31 / .74) 0%, rgb(8 18 31 / .34) 32%, rgb(8 18 31 / 0) 50%);

  /* Tipografía */
  --cx-serif: "Fraunces", ui-serif, Georgia, serif;
  --cx-sans: "Instrument Sans", ui-sans-serif, system-ui, sans-serif;
  --cx-mono: "IBM Plex Mono", ui-monospace, Menlo, monospace;
  --cx-display-xl: clamp(2.75rem, 1.2rem + 5.2vw, 6.5rem);  /* H1 hero, 44→104 */
  --cx-display-l:  clamp(2.5rem, 1rem + 5vw, 6rem);         /* H2 contacto/nosotros */
  --cx-h2: clamp(2.125rem, 1.4rem + 2.6vw, 4rem);           /* 34→64 */
  --cx-h3: clamp(1.625rem, 1.3rem + 1.1vw, 2.5rem);         /* etapas, verbos 26→40 */
  --cx-lead: clamp(1.125rem, 1.05rem + .3vw, 1.3125rem);
  --cx-body: 1rem;      /* nunca < 16 px en cuerpo */
  --cx-small: .875rem;
  --cx-label: .75rem;   /* mono MAYÚSCULAS, mínimo absoluto 12 px */
  --cx-data: 1.5rem;    /* «720 W» en filas de datos, mono */

  /* Espacio (base 4) */
  --cx-1: 4px; --cx-2: 8px; --cx-3: 12px; --cx-4: 16px; --cx-5: 24px; --cx-6: 32px;
  --cx-7: 48px; --cx-8: 64px; --cx-9: 96px; --cx-10: 128px; --cx-11: 192px;
  --cx-section-y: clamp(96px, 14vh, 176px);
  --cx-page: clamp(20px, 5.5vw, 88px);
  --cx-gutter: clamp(16px, 1.6vw, 24px);
  --cx-max: 1440px;
  --cx-nav-h: 64px;   /* 56px < 768 */

  /* Forma: arquitectónica, casi recta */
  --cx-radius: 2px;

  /* Movimiento */
  --cx-ease: cubic-bezier(.22, 1, .36, 1);
  --cx-ease-inout: cubic-bezier(.65, 0, .35, 1);
  --cx-t-ui: 160ms;  --cx-t-fade: 320ms;  --cx-t-reveal: 640ms;
  --cx-t-chapter: 400ms;  --cx-t-hero: 1600ms;
  /* Cámara 3D: amortiguación λ = 3.2 (≈0,9 s al 95 %); sin token CSS */

  /* Capas */
  --cx-z-stage: 0; --cx-z-scrim: 1; --cx-z-copy: 2; --cx-z-rail: 3;
  --cx-z-nav: 100; --cx-z-menu: 200; --cx-z-modal: 300; --cx-z-skip: 500;
}
```

## 2. Tipografía
- **Familias:** se mantienen las OFL locales (Fraunces, Instrument Sans, IBM Plex Mono). No hay cambio de familia.
- **Ajuste recomendado:** el subset actual de Fraunces solo cubre `wght 520–560`. Para un tono editorial más fino, re-subsetear la **misma familia** (OFL, latin, ejes `opsz` + `wght` 300–560) y usar `wght 360` en los display. Si no se re-subsetea, usar 520 y reducir 8 % los tamaños display.
- **Display (H1/H2/H3):**
  - `font-family: var(--cx-serif)`, `font-optical-sizing: auto` (opsz alto en tamaños grandes), `font-weight: 360`;
  - `letter-spacing: -0.025em` (H1), `-0.02em` (H2), `-0.01em` (H3);
  - `line-height: .98` (H1), `1.02` (H2), `1.1` (H3);
  - `text-wrap: balance`; H1 con `max-width: 13ch`.
- **Lead/cuerpo:** Instrument Sans 400, `line-height: 1.5–1.6`, medida máxima de 34ch en microtextos de etapas y 60ch en párrafos.
- **Etiquetas:** Plex Mono 400, 12 px, MAYÚSCULAS, `letter-spacing: .12em`. Formato de índice: `02 — TECNOLOGÍA`. Sin filete delante (eso es de la referencia).
- **Datos:** Plex Mono 24 px (`720 W`, `N-Type`, `Bifacial`) con la descripción sans de 15 px a la derecha.
- Cifras con espacio fino antes de la unidad: «720 W».

## 3. Grid y responsive
| Rango | Columnas | Márgenes | Notas |
|---|---|---|---|
| < 768 | 4 | 20 px | Barra 56 px; CTA a ancho completo; pósters en la instalación |
| 768–1079 | 8 | `--cx-page` | Tecnología/Servicios apilados: imagen arriba, texto debajo |
| 1080–1439 | 12 | `--cx-page` | Diseño completo; `filmOffset` activo |
| ≥ 1440 | 12 | contenido máx. 1440 centrado | Hero e instalación siempre a sangre |

- Usar `svh` para hero y escenas (evita saltos de barra en móvil).
- Nunca scroll horizontal; probar a 360 px de ancho.

## 4. Componentes
**Barra de navegación (`CxHeader`)**
- Altura `--cx-nav-h`, `position: fixed`.
- Sobre el hero: transparente, con texto `--cx-on-dark-1`.
- Al pasar el hero: fondo `--cx-noche-950` sólido y filete inferior `--cx-line-dark` (sin `backdrop-filter`).
- Contenido: wordmark oficial (22/18 px de alto, `alt="K’antati Solar"`), «Asesoramiento ↗» (sans 14 px, 500) y botón «Menú» (44 × 44 mínimo, `aria-expanded`, `aria-controls`).

**Menú (`CxMenu`)**
- Capa a pantalla completa `--cx-noche-950`.
- Lista de capítulos en Fraunces `--cx-h2`, con número mono a la izquierda.
- Atrapa el foco y cierra con `Esc`; devuelve el foco al botón.
- Entrada: fundido de 320 ms (instantáneo con movimiento reducido).

**Botón primario «sol»**
- Medidas: alto 52 px (48 en móvil), `padding: 0 22px`, radio 2 px.
- Colores: fondo `--cx-sol-500`, texto `--cx-tinta-900`. Tipografía: sans 15 px, peso 600, `letter-spacing: .01em`. Icono ↗ de 18 px.
- Hover: el fondo pasa a `--cx-sol-300` («hacia el mediodía») en 160 ms. Active: `translateY(1px)`.
- Sin degradado, sin sombra ni brillo.

**Botón secundario «línea»**
- Mismas medidas que el primario, transparente, borde de 1 px `currentColor` al 48 %.
- Hover: borde al 100 %.

**Enlace de texto**
- Subrayado de 1 px con `text-underline-offset: 6px`.
- Hover: el subrayado se vuelve `--cx-sol-500` (sobre claro) o `--cx-sol-300` (sobre oscuro).

**Foco (global)**
- `outline: 2px solid`, `outline-offset: 3px`.
- Color `--cx-celda-700` sobre claro y `--cx-sol-300` sobre oscuro.
- Nunca se elimina sin sustituto.

**Arco solar (`SunArc`)** — motivo propio, derivado del sol del logo
- Medio arco SVG de 1 px (`--cx-line-*`) con un punto de 6 px `--cx-sol-300` cuya posición sobre el arco es el progreso.
- Usos: índice del hero (estático 1/6), carril de la instalación (progreso 6 etapas) y barra de la presentación.
- Siempre `aria-hidden`; el progreso real se anuncia en texto («Etapa 4 de 6»). No usarlo en más sitios.

**Fila de datos (`SpecRow`)** y **fila de servicio (`ServiceRow`)**
- Grid de dos o tres columnas con filete superior `--cx-line-light`, `padding: 20px 0`.
- `SpecRow`: dato mono a la izquierda, descripción a la derecha.
- `ServiceRow`: número mono | verbo Fraunces `--cx-h3` | línea `--cx-grafito-600`.
- Sin fondo, sin tarjeta, sin icono.

**Conmutador de cara (`FaceToggle`)**
- Dos botones de texto con `aria-pressed`.
- El activo lleva un subrayado de 2 px `--cx-sol-500`. Área táctil ≥ 44 px.

**Artículo de etapa (`StepArticle`)**
- Etiqueta mono `03 — 06`, H3 Fraunces y microtexto `--cx-lead` en `--cx-on-dark-2`.
- `id="etapa-N"`; contiene `<img>` de póster en línea (ver §7 de dirección creativa).

**Figura editorial**
- Rectángulo limpio, `aspect-ratio: 4/5`, `object-fit: cover`.
- `<figcaption>` mono de 12 px debajo («Imagen conceptual»), no superpuesto.
- Carga diferida.

**Formulario (LeadForm: solo estilo)**
- Panel `--cx-cal-50` con relleno de 32–40 px y radio de 2 px.
- Etiqueta encima: sans 14 px, 600, `--cx-tinta-900`.
- Campo: alto 52 px, fondo `#fff`, borde de 1 px `--cx-borde-campo`, radio 2 px, `font-size: 16px` (evita el zoom de iOS).
- Foco: borde `--cx-celda-700` + anillo global.
- Error: texto `--cx-error` con icono, `aria-describedby` y resumen enfocado (comportamiento existente).
- Checkbox de consentimiento de 22 px con etiqueta clicable.
- Botón de envío: primario «sol» a ancho completo.
- No tocar los nombres de campo, la validación, la idempotencia ni la API.

## 5. Movimiento
- **Revelado:**
  - opacidad de 0 a 1 + `translateY(16px → 0)` en 640 ms con `--cx-ease`, una sola vez, por sección;
  - IntersectionObserver, o `animation-timeline: view()` dentro de `@supports`, con fallback visible;
  - el contenido nunca depende de la animación para mostrarse.
- **Prohibido:** parallax agresivo, scroll-jacking, snapping obligatorio, autoplay de vídeo, cursores personalizados, animaciones continuas en la 3D, preloader.
- **`prefers-reduced-motion: reduce`:**
  - sin translate ni escala, fundidos instantáneos;
  - cámara en corte (modo `cut` existente);
  - módulos ya colocados;
  - sin bucle en el indicador de scroll;
  - controles de la presentación siempre visibles.

## 6. Accesibilidad
- `lang="es"`.
- Enlaces de salto: «Ir al contenido» y «Saltar instalación».
- Un solo H1; H2 por sección; H3 en etapas y servicios.
- El canvas lleva `aria-hidden="true"`; el equivalente textual son los artículos de etapa.
- Contraste AA en todo el texto. El texto sobre foto se valida en la captura: ≥ 4.5:1 en la caja del H1 y del subtítulo con el scrim aplicado.
- Áreas táctiles ≥ 44 × 44 px.
- La presentación funciona por completo con teclado.
- `alt` descriptivos en español, terminados en «(imagen conceptual)» en las fotos de IA.

## 7. Carga y rendimiento (objetivos a medir, no afirmaciones)
- **Hero:**
  - `<picture>` con AVIF + WebP;
  - `srcset` horizontal 1280/1920/2560 y retrato `(max-width: 767px)` 750/1080;
  - `fetchpriority="high"`, sin `loading=lazy`;
  - color de fondo de reserva `--cx-noche-900` mientras carga.
- **Pesos objetivo:** hero escritorio ≤ 350 KB, retrato ≤ 200 KB, editorial ≤ 180 KB.
- **3D:** `import()` dinámico cuando la sección está a 1 viewport (`rootMargin: "100% 0px"`); módulo y casa comparten chunk; un solo canvas activo (el bus actual).
- **Servicios:** imagen `loading="lazy" decoding="async"`.
- **En la revisión, reportar medido:**
  - LCP del hero (escritorio y móvil con throttling);
  - JS inicial de `/` sin 3D;
  - momento de carga del chunk 3D;
  - draw calls y triángulos tras los cambios de la escena.
- No declarar FPS en móvil físico sin dispositivo.

## 8. Mapa de componentes (sugerido; Codex decide archivos)
```
app/page.tsx → CinematicHome
  CxHeader (+ CxMenu)
  HeroPrimeraLuz        picture + scrim + copy + CTA + ScrollCue + SunArc(índice)
  TechnologyModule      SpecRow×3 + SceneShell(product, fondo losa) + FaceToggle + SystemStrip
  InstallationStory     StickyStage[SceneShell(stage 1–6, filmOffset) | StagePosters]
                        + StepArticle×6 + StepRail(SunArc) + SkipLink + CtaBand
  ServicesEditorial     Figure(4:5) + ServiceRow×4 + OfferBand(Equipos|Servicio) + cutNote
  AboutStatement
  ContactSection        NextSteps + LeadForm (sin cambios de lógica)
  CxFooter
app/presentacion → PresentationDeck (5 capítulos; reutiliza teclado y kiosko de presentation.tsx)
datos: src/lib/cinematic-content.ts (textos de creative-direction §5) + content.ts (cutNote)
escena: solar-scene.tsx → tabla de keyframes 1–6, zona de techo, caída de módulos, trazos DC/AC/tierra,
        AgX + niebla + silueta, filmOffset, fondo losa en modo producto, pósters nuevos
```

## 9. Criterios para UNA revisión de implementación (con capturas reales)
**Capturas:**
- 1440 × 900 y 390 × 844 (más 1920 × 1080 solo para hero e instalación);
- estados: hero; tecnología frontal y posterior; etapas 1–6 en escritorio con WebGL; etapas 1–6 en móvil con pósters; movimiento reducido; WebGL desactivado; formulario con error y con éxito (más el registro en `/admin`); presentación, capítulos 1–5 y la etapa 4/6.

**Aprobado si:**
1. Hero:
   - H1 y subtítulo legibles (≥ 4.5:1 medido en la captura);
   - la casa no queda tapada por el texto en 1440 ni en 390;
   - CTA visible sin scroll;
   - barra con tres elementos.
2. Ninguna tarjeta SaaS, ningún blur o vidrio, ningún brillo neón, ningún icono eco. Naranja solo en CTA, filetes activos y punto del arco; azul en módulos y foco.
3. Instalación:
   - seis estados distintos y en orden;
   - el módulo de la etapa 4 termina apoyado en los rieles;
   - la recorrida DC de la etapa 5 es continua del arreglo a las protecciones y al inversor;
   - el scroll con rueda o trackpad es nativo (se puede atravesar la sección rápido);
   - la cámara se asienta en ≈ 1 s sin tirones visibles.
4. Móvil: sin scroll horizontal, cuerpo ≥ 16 px, pósters cargados, objetivos táctiles ≥ 44 px.
5. Sin WebGL o sin JS: mismos textos con pósters; ningún hueco vacío.
6. Formulario y CRM: mismos campos, errores, éxito y registro persistido.
7. Rendimiento reportado con números medidos (§7), sin adjetivos.

**No bloqueante:** diferencias de 1–4 px, matices de color en la escena, microajustes de `filmOffset`. Se anotan, no se pulen en bucle.
