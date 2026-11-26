> Iteración experimental: ver [Primera luz](cinematic/implementation.md), [dirección creativa](cinematic/creative-direction.md) y [sistema de diseño](cinematic/design-system.md). El texto siguiente documenta el baseline preservado.

# K’antati Solar — Sistema de diseño

Propietario de este documento: Claude Code (dirección creativa). Implementa: Codex.
Versión 1.0 — 11 noviembre 2026. Complementa a `docs/creative-direction.md` (concepto, composiciones, copy, escena 3D, aceptación).

Este archivo es la **fuente de verdad visual**: tokens, componentes, accesibilidad, movimiento y presupuestos. Si un valor aquí y una captura no coinciden, gana este documento salvo acuerdo escrito en `docs/agent-delegation.md`.

---

## 1. Principios

1. **Calidez + precisión.** Papel cálido, tipografía editorial y luz de amanecer (hogar, Cochabamba) combinados con anotaciones técnicas, filetes y numeración de láminas (ingeniería, confianza).
2. **Honestidad visible.** Todo valor técnico ilustrativo lleva la etiqueta `REF.` o una nota. Nada de cifras de ahorro, precios ni garantías.
3. **Una sola firma, usada con moderación.** Arco solar, celda y anotación técnica (ver §9). Como máximo un arco solar decorativo por viewport.
4. **Nada de plantilla SaaS.** Prohibidas las rejillas de 3+ tarjetas idénticas con borde/sombra. El contenido se organiza en listas editoriales, dípticos, reglas y diagramas.
5. **El contenido funciona sin canvas.** El 3D enriquece; texto, formulario y CTA funcionan sin WebGL, sin JS de animación y con movimiento reducido.

---

## 2. Logo: uso técnico

### Hallazgos de inspección
- `public/brand/logo-kantati.png` y `~/Downloads/logo-kantati.png` son el mismo archivo (SHA-1 `a40673fe…a67594`).
- **Es un JPEG con extensión .png**: 1024×1024, 3 canales, **sin alfa**, fondo blanco `#FFFFFF`.
- Bandas medidas: marca (sol + panel) x 237–786, y 187–679; logotipo «K’antati Solar» x 102–922, y 712–811.
- Colores muestreados: degradado del logotipo `#F4520A` → `#F08207` → `#F8C90A`; sol `#FDDA26`/`#FDBE17`, rayos `#FF790C`/`#FE5C09`; panel `#1559A0` / `#2679BD` / `#2A93E2`.

### Derivados permitidos (solo recorte sin pérdida; no redibujar, recolorear, deformar ni aplicar filtros)
| Derivado | Recorte en el original (x, y, ancho, alto) | Uso |
|---|---|---|
| `logo-lockup` (apilado) | 90, 175, 845, 649 | Pie, login CRM, portada de presentación |
| `logo-mark` (sol + panel) | 225, 175, 574, 517 | Cabecera, favicon, CRM |
| `logo-wordmark` | 90, 700, 845, 124 | Cabecera (junto a la marca) |
| Iconos | `logo-mark` centrado en un cuadrado blanco con 12 % de margen | `favicon.ico` 32/16, `icon.png` 512/192, `apple-touch-icon` 180 |

Exportar PNG o WebP sin pérdida a 1× y 2×. Nunca mostrar un derivado por encima de su resolución nativa en píxeles de dispositivo (p. ej., `logo-lockup` ≤ 422 px CSS de ancho en pantallas 2×).

### Integración con fondos (el JPEG no tiene transparencia)
- **Fondos claros** (`paper-*`): `mix-blend-mode: multiply`. El blanco se funde con el papel. Obligatorio comprobar que no se vea ningún recuadro.
- **Fondos oscuros, el 3D o fotos**: el logo va siempre sobre un **sello** blanco: `#FFFFFF`, radio 16–20 px, padding 12–16 px, `--shadow-soft`. Nunca usar `multiply` sobre fondo oscuro.
- **Cabecera** (recomendado): bloque horizontal = `logo-mark` de 40 px de alto + 10 px de separación + `logo-wordmark` de 22 px de alto, centrados verticalmente. Es una disposición de piezas oficiales sin modificar. Necesita la aprobación de Andre; si no se aprueba, usar solo `logo-wordmark`.
- Tamaños mínimos: logotipo ≥ 18 px de alto; marca ≥ 24 px. Espacio libre alrededor ≥ 0,8 × la altura del logotipo.
- Accesibilidad: el enlace del logo usa `aria-label="K’antati Solar, inicio"`; las imágenes internas, `alt=""`.
- Pendiente con el propietario: logo vectorial (SVG) o PNG con transparencia. Cuando exista, sustituye los derivados y elimina el `multiply`.

---

## 3. Color

### 3.1 Primitivos (hex exactos)
| Token | Hex | Origen / uso |
|---|---|---|
| `paper-50` | `#FBF7F0` | Fondo de página (papel cálido) |
| `paper-100` | `#F4ECDF` | Secciones alternas, hover de filas |
| `paper-200` | `#E9DDCA` | Hundidos, botón deshabilitado |
| `white` | `#FFFFFF` | Superficies de formulario, cajón CRM, sello del logo |
| `ink-900` | `#1B1612` | Texto principal |
| `ink-700` | `#463C33` | Texto secundario, enlaces de navegación |
| `ink-500` | `#6B5E52` | Texto atenuado, ayudas, placeholders |
| `line` | `#DDD1BD` | Filetes decorativos (no transmiten información) |
| `line-strong` | `#8A7C6C` | Bordes de campos y controles (contraste ≥ 3:1) |
| `sun-300` | `#FDDA26` | Núcleo del sol del logo; foco en superficies oscuras |
| `sun-400` | `#FDBE17` | Sol; final del degradado; acentos sobre noche |
| `flame-400` | `#FF790C` | Rayos; punto activo de la navegación |
| `flame-500` | `#F4520A` | Naranja del logotipo; subrayados; inicio del degradado |
| `flame-700` | `#B83A06` | Terracota solar (texto naranja grande, iconos) |
| `flame-800` | `#8F2E05` | Texto naranja de cuerpo y énfasis |
| `cell-400` | `#2A93E2` | Celda clara del panel; módulos «fantasma» 3D |
| `cell-500` | `#2679BD` | Celda media; segmento «Nuevo» de la barra CRM |
| `cell-600` | `#1559A0` | Celda oscura; **anillo de foco en superficies claras** |
| `cell-800` | `#0E3A6B` | Texto azul profundo |
| `night-950` | `#08121F` | Fondo del modo presentación |
| `night-900` | `#0B1829` | Secciones oscuras (Tecnología, panel Services) |
| `night-800` | `#10233A` | Superficies elevadas sobre noche |
| `night-700` | `#1A3352` | Bordes y hover sobre noche |
| `mist-300` | `#AFC0D3` | Texto secundario sobre noche |
| `mist-400` | `#8FA3BA` | Texto atenuado sobre noche |
| `leaf-700` / `leaf-100` | `#256B40` / `#E2F0E6` | Estado «Interesado», éxito |
| `danger-600` / `danger-100` | `#B42318` / `#FCE9E7` | Errores, eliminar |
| `amber-800` / `amber-100` | `#6E4300` / `#FCEFC7` | Estado «Contactado» |
| `blue-800` / `blue-100` | `#0E3A6B` / `#E1EDF9` | Estado «Nuevo» |
| `stone-700` / `stone-100` | `#4A4540` / `#ECE6DE` | Estado «No interesado» |

### 3.2 Degradado de marca «amanecer»
`linear-gradient(100deg, #F4520A 0%, #FF790C 48%, #FDBE17 100%)`, igual que el logotipo.
**Solo** se usa en: botón primario, punto solar del arco de progreso, trazo bajo el H1 del hero, celdas completadas del navegador de etapas y el sol del estado de éxito. Nunca en fondos amplios, texto con degradado ni bordes.

### 3.3 Tokens semánticos
| Semántico | Superficie clara (por defecto) | `[data-surface="night"]` |
|---|---|---|
| `--k-bg` | `paper-50` | `night-900` |
| `--k-bg-alt` | `paper-100` | `night-800` |
| `--k-surface` | `white` | `night-800` |
| `--k-fg` | `ink-900` | `paper-50` |
| `--k-fg-2` | `ink-700` | `mist-300` |
| `--k-fg-3` | `ink-500` | `mist-400` |
| `--k-border` | `line` | `rgb(175 192 211 / .22)` |
| `--k-border-strong` | `line-strong` | `mist-400` |
| `--k-accent-text` | `flame-800` | `sun-400` |
| `--k-underline` | `flame-500` | `sun-400` |
| `--k-focus` | `cell-600` | `sun-300` |

Los componentes usan solo tokens semánticos; ningún hex suelto en componentes.

### 3.4 Contraste verificado (WCAG 2.x, calculado con la fórmula de luminancia relativa)
| Par | Ratio | Uso permitido |
|---|---|---|
| ink-900 / paper-50 | 16,81 | Todo texto |
| ink-700 / paper-50 | 10,06 | Texto secundario |
| ink-500 / paper-50 | 5,87 | Atenuado, cualquier tamaño |
| ink-500 / paper-100 | 5,35 | Atenuado en secciones alternas |
| ink-500 / paper-200 | 4,68 | Mínimo AA; solo texto ≥ 14 px |
| ink-500 / white | 6,27 | Ayudas y placeholders en campos |
| ink-900 / flame-500 | 5,18 | Texto del botón primario (inicio del degradado, peor caso) |
| ink-900 / sun-400 | 10,73 | Texto del botón primario (final del degradado) |
| flame-800 / paper-50 | 7,68 | Énfasis naranja en texto |
| flame-700 / paper-50 | 5,39 | Naranja en texto (cualquier tamaño) |
| cell-600 / paper-50 | 6,62 | Anillo de foco, enlaces azules |
| line-strong / white | 4,05 | Bordes de campos (≥ 3:1 no textual) |
| line-strong / paper-50 | 3,80 | Bordes de controles sobre papel |
| paper-50 / night-900 | 16,71 | Texto sobre noche |
| mist-300 / night-900 | 9,60 | Secundario sobre noche |
| mist-400 / night-900 | 6,90 | Atenuado sobre noche |
| mist-300 / night-700 | 6,90 | Secundario sobre hover oscuro |
| sun-400 / night-900 | 10,67 | Acentos y enlaces sobre noche |
| sun-300 / night-900 | 12,94 | Foco sobre noche |
| leaf-700 / leaf-100 | 5,48 | Insignia «Interesado» |
| amber-800 / amber-100 | 7,43 | Insignia «Contactado» |
| blue-800 / blue-100 | 9,63 | Insignia «Nuevo» |
| stone-700 / stone-100 | 7,64 | Insignia «No interesado» |
| danger-600 / white | 6,57 | Errores, botón eliminar (texto blanco: 6,57) |

**Prohibido**: texto blanco sobre `flame-500` (3,47); `flame-500` como color de texto de cuerpo (3,25); `sun-*` como texto o icono informativo sobre papel (1,57); `line` como borde de control (1,41).

---

## 4. Tipografía

### 4.1 Familias (todas OFL 1.1, autoalojadas; ninguna petición a Google Fonts ni a CDN)
| Rol | Familia | Archivo (subset latin: cubre á é í ó ú ñ ü ¿ ¡ y ’ U+2019) | Peso |
|---|---|---|---|
| Display / titulares | **Fraunces** variable (ejes `wght` 100–900 + `opsz` 9–144) | `@fontsource-variable/fraunces` → `fraunces-latin-opsz-normal.woff2` | 67 KB |
| Texto / UI | **Instrument Sans** variable (`wght` 400–700) | `@fontsource-variable/instrument-sans` → `instrument-sans-latin-wght-normal.woff2` | 30 KB |
| Anotación / datos | **IBM Plex Mono** 400 y 500 | `@fontsource/ibm-plex-mono` → `ibm-plex-mono-latin-400-normal.woff2`, `…-500-normal.woff2` | 15 + 15 KB |

Total: **127 KB**. Precargar solo Fraunces e Instrument Sans (97 KB). Cargar con `next/font/local` (`display: 'swap'`, `adjustFontFallback` para métricas). Las licencias OFL se copian al repositorio. Paquetes verificados en npm el 11/11/2026 (versión 5.3.0, OFL-1.1). No cargar la cursiva de Fraunces ni el eje `SOFT` (121 KB): el énfasis se hace con peso o color.

Pilas de reserva:
```css
--font-display: "Fraunces", ui-serif, "Iowan Old Style", "Palatino Linotype", Georgia, serif;
--font-sans: "Instrument Sans", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
--font-mono: "IBM Plex Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
```

### 4.2 Escala (fluida de 360 a 1440 px)
| Token | Familia | Tamaño (móvil → escritorio) | Interlineado | Tracking | Peso |
|---|---|---|---|---|---|
| `display` | Fraunces, `opsz` automático | `clamp(2.75rem, 1.55rem + 5vw, 6rem)` 44→96 | 1.0 | -0.025em | 520 |
| `h1` | Fraunces | `clamp(2.25rem, 1.6rem + 2.6vw, 3.75rem)` 36→60 | 1.05 | -0.02em | 540 |
| `h2` | Fraunces | `clamp(2rem, 1.45rem + 2.2vw, 3.5rem)` 32→56 | 1.06 | -0.018em | 540 |
| `h3` | Fraunces | `clamp(1.5rem, 1.3rem + 0.8vw, 2rem)` 24→32 | 1.15 | -0.01em | 560 |
| `h4` | Instrument Sans | `1.25rem` 20 | 1.3 | 0 | 600 |
| `lead` | Instrument Sans | `clamp(1.125rem, 1.05rem + 0.35vw, 1.375rem)` 18→22 | 1.5 | 0 | 400 |
| `body` | Instrument Sans | `clamp(1rem, 0.97rem + 0.15vw, 1.0625rem)` 16→17 | 1.6 | 0 | 400 |
| `small` | Instrument Sans | `0.9375rem` 15 | 1.5 | 0 | 400/500 |
| `caption` | Instrument Sans | `0.875rem` 14 | 1.45 | 0.005em | 400 |
| `label` | Plex Mono, MAYÚSCULAS | `0.75rem` 12 (13 en ≥ lg) | 1.3 | 0.08em | 500 |
| `data` | Plex Mono | `0.9375rem` 15 | 1.4 | 0 | 400 |
| `slide-title` (presentación) | Fraunces | `5.2cqw` | 1.0 | -0.02em | 520 |
| `slide-body` (presentación) | Instrument Sans | `1.6cqw` (≈ 30 px a 1920) | 1.45 | 0 | 400 |

Reglas:
- `text-wrap: balance` en `display`, `h1`–`h3`; `text-wrap: pretty` en párrafos. Ancho máximo de párrafo 62ch y de `lead` 52ch.
- `hyphens: auto` solo en cuerpo con viewport < 480 px (`lang="es-BO"`); nunca en titulares. `overflow-wrap: break-word` en titulares como seguridad.
- Mínimo absoluto: 12 px (solo `label` en mono mayúsculas). El texto de cuerpo nunca baja de 16 px. Los campos de formulario usan ≥ 16 px (evita el zoom de iOS).
- Números: formato `es-BO` (`2,88 kWp`, `720 W`, `Bs 350`). Valores técnicos y columnas numéricas del CRM en mono (alineación tabular).
- Siempre se escribe «K’antati» con apóstrofo tipográfico U+2019.

---

## 5. Espacio, grid y breakpoints

### 5.1 Espaciado (base de 4 px)
`--space-1` 4 · `-2` 8 · `-3` 12 · `-4` 16 · `-5` 20 · `-6` 24 · `-7` 32 · `-8` 40 · `-9` 48 · `-10` 64 · `-11` 80 · `-12` 96 · `-13` 128 · `-14` 168 px.
- Padding vertical de sección: `clamp(80px, 11vw, 168px)`.
- Cabecera de sección → contenido: `clamp(40px, 5vw, 64px)`.
- Ritmo de base: 8 px; los componentes usan múltiplos de 4.

### 5.2 Breakpoints
`sm` 480 · `md` 768 · `lg` 1080 · `xl` 1360 · `2xl` 1600 (mobile-first, `min-width`).

### 5.3 Grid y contenedor
| Rango | Columnas | Gutter | Padding lateral |
|---|---|---|---|
| < 768 | 4 | 16 px | 20 px |
| 768–1079 | 8 | 20 px | 32 px |
| ≥ 1080 | 12 | 24 px (32 en ≥ 1360) | `clamp(32px, 4vw, 56px)` |

- Contenedor: `max-width: 1360px` de contenido, centrado.
- **Sangrado** (`.bleed-right` / `.bleed-left`): el elemento se extiende hasta el borde del viewport con `margin-inline-end: calc((100vw - min(100vw - 2*pad, 1360px)) / -2)`. Lo usan la ventana 3D del hero, el canvas fijo de Instalación y el díptico de Soluciones.
- La composición es asimétrica: texto en las columnas 1–5 y medio visual en 6–12 con sangrado. Nunca centrar todo.
- Sin scroll horizontal entre 320 px y 2560 px (criterio de aceptación).

---

## 6. Bordes, radios, sombras y capas

### Radios (derivados de las celdas redondeadas del panel del logo)
`--radius-xs` 4 (chips mono) · `--radius-sm` 6 (anotaciones, celdas del navegador) · `--radius-md` 10 (campos, botones) · `--radius-lg` 16 (formulario, cajón, sello) · `--radius-xl` 28 (ventana 3D escritorio; 24 en móvil) · `--radius-pill` 999 (solo insignias de estado).

### Bordes
- Filete decorativo: 1 px `--k-border`.
- Control: 1,5 px `--k-border-strong`.
- Línea de anotación: 1 px `ink-900` al 60 % (claro) / `paper-50` al 70 % (noche).
- Énfasis lateral de la «nota honesta» y fila CRM seleccionada: 3 px `flame-500`.

### Sombras (tinte cálido, nunca gris neutro)
```css
--shadow-soft:  0 1px 2px rgb(27 22 18 / .06), 0 1px 1px rgb(27 22 18 / .04);
--shadow-lift:  0 10px 28px -12px rgb(27 22 18 / .22), 0 2px 6px rgb(27 22 18 / .06);
--shadow-float: 0 28px 64px -20px rgb(11 24 41 / .38), 0 4px 12px rgb(11 24 41 / .10);
--shadow-glow:  0 10px 28px -10px rgb(244 82 10 / .55);   /* hover del botón primario */
```
Elevación: página (ninguna) → formulario y sello (`soft`) → menú, popovers (`lift`) → cajón, diálogo (`float`).

### Capas (z-index)
`base` 0 · `raised` 10 · `canvas-overlay` 20 · `header` 100 · `mobile-cta` 110 · `drawer` 200 · `modal` 300 · `toast` 400 · `skip-link` 500.

---

## 7. Iconografía, ilustración y diagramas

- Iconos de UI: **Lucide** (ISC), importados uno a uno (sin la librería completa). Trazo 1,5 px, 24 px (20 px en CRM denso), puntas redondeadas.
- Iconos de etapa: 01 `clipboard-list`, 02 `ruler`, 03 `truck`, 04 `wrench`, 05 `layout-grid` (2×2 = los cuatro módulos), 06 `cable`, 07 `gauge`, 08 `life-buoy`.
- Diagramas (sistema completo, modalidades, regla de calidad): SVG en línea, trazo 1,5 px `--k-fg`, puntas y uniones redondeadas. Módulos en `cell-500`. Solo los elementos de «energía» (flujo, sol) usan `flame-500`/`sun-400`. Etiquetas en `label` mono.
- **Sin fotos de stock, sin imágenes generadas por IA de instalaciones, personas o equipos «propios»**. Las imágenes son renders de la escena 3D (pósters) o diagramas.
- Los iconos decorativos llevan `aria-hidden="true"`. Los botones con solo icono llevan `aria-label` en español.

---

## 8. Movimiento

### Tokens
```css
--dur-instant: 80ms;    /* presión de botón */
--dur-fast: 140ms;      /* hover, color */
--dur-base: 220ms;      /* cambio de estado UI, tabs */
--dur-slow: 360ms;      /* menú móvil, cajón (cierre 240ms) */
--dur-reveal: 640ms;    /* aparición de bloques de texto */
--dur-camera: 1200ms;   /* transición de cámara entre etapas 3D */
--dur-build: 1600ms;    /* secuencias de construcción 3D (anclajes, módulos) */
--ease-out-soft: cubic-bezier(.22, 1, .36, 1);   /* «amanecer», entradas */
--ease-in-out: cubic-bezier(.65, 0, .35, 1);     /* cámara, tabs */
--ease-in: cubic-bezier(.55, 0, 1, .45);         /* salidas (más rápidas que las entradas) */
```

### Patrones
- **Aparición de texto**: opacidad 0→1 + `translateY(16px)`→0, `--dur-reveal`, escalonado de 70 ms, como máximo 4 elementos por grupo, una sola vez. La clase `.js-reveal` la añade JS: sin JS, todo es visible.
- **Botón**: hover `translateY(-1px)` + `--shadow-glow`; flecha +3 px; presión `translateY(0)`.
- **Dibujo de diagramas**: `stroke-dashoffset` 900 ms `--ease-out-soft` al entrar en vista.
- **Cámara 3D**: amortiguación continua hacia el keyframe de la etapa (ver dirección creativa §5.7), equivalente a `--dur-camera`.
- Solo se animan `transform` y `opacity` (y uniformes/posiciones en WebGL). Nunca `width`, `height`, `top` ni `left`.

### Movimiento reducido (`prefers-reduced-motion: reduce` o el interruptor «Reducir movimiento» del pie, guardado en `localStorage` con try/catch)
- Todas las duraciones de transformación pasan a 0. Se permiten fundidos de opacidad ≤ 150 ms.
- Sin apariciones al hacer scroll (todo visible), sin parallax, sin deriva de cámara, sin barrido solar automático.
- 3D: cambio de etapa por **corte** directo o fundido de 150 ms. Las secuencias de construcción muestran directamente el estado final. El flujo del cable queda como línea discontinua estática.
- Sin reproducción automática en el modo presentación salvo que la persona la active explícitamente.
- Cualquier animación automática de más de 5 s tiene un control visible «Pausar animación» (WCAG 2.2.2).

---

## 9. Componentes

### 9.1 Firma visual
- **Arco solar**: arco SVG punteado (`stroke-dasharray: 1 7`, 1,5 px, puntas redondeadas, `--k-fg` al 45 %) con un punto solar de 10–14 px relleno con el degradado de marca y un halo `sun-300` al 35 %. Se usa en el hero (ornamento), en el HUD de progreso de Instalación (8 marcas), en el ilustrativo de Beneficios y en el éxito del formulario. Decorativo: `aria-hidden`.
- **Celda**: rectángulo redondeado (radio ≈ 12 % del lado corto) como el panel del logo. Viñetas (8×6 px), glifo 2×2 = «4 módulos de referencia» y celdas del navegador de etapas.
- **Anotación técnica**: punto 8 px (`sun-400` con anillo `ink-900` de 1,5 px) + línea guía de 1 px + etiqueta mono 12–13 px en mayúsculas, fondo `paper-50` al 92 % con `backdrop-filter: blur(6px)`, padding 6×8, `--radius-sm`. Los valores ilustrativos llevan antes un chip `REF.` invertido (`ink-900` sobre fondo, texto `paper-50`). Las líneas «se dibujan» en 400 ms.
- **Cabecera de lámina**: `label` mono «LÁMINA 02 · TECNOLOGÍA» + filete de 40 px `flame-500` de 2 px + H2. Numeración: Beneficios 01, Tecnología 02, Instalación 03, Soluciones 04, Nosotros 05, Contacto 06.

### 9.2 Botones
| Variante | Estilo | Estados |
|---|---|---|
| **Primario «amanecer»** | Fondo con el degradado de marca; texto `ink-900` Instrument Sans 600; `box-shadow: inset 0 0 0 1px rgb(27 22 18 / .12), inset 0 1px 0 rgb(255 255 255 / .35)`; `--radius-md`; flecha opcional a la derecha | Hover: `--shadow-glow`, `translateY(-1px)`, `filter: saturate(1.06)`. Presión: sin desplazamiento. Deshabilitado: fondo `paper-200`, texto `ink-500`, sin sombra. Ocupado: spinner 16 px + «Enviando…», `aria-busy="true"`, deshabilitado |
| **Secundario** | Transparente, borde 1,5 px `--k-fg`, texto `--k-fg` | Hover: fondo `--k-fg`, texto `--k-bg` |
| **Terciario / enlace** | Texto `--k-fg` 600, subrayado 1,5 px `--k-underline`, `text-underline-offset: 5px` | Hover: subrayado de 3 px |
| **Peligro** | Fondo `danger-600`, texto blanco | Hover: `#931C13` |
| **Icono** | 44×44, `--radius-md`, transparente, `aria-label` obligatorio | Hover: `--k-bg-alt` |

Tamaños: `lg` 56 px (padding 0 28, 17 px), `md` 48 px (0 22, 16 px), `sm` 40 px (0 16, 15 px; solo en CRM de escritorio, con área táctil ≥ 44 vía padding). El CTA de la cabecera mide 44 px. En móvil, los CTA principales ocupan todo el ancho.
Etiquetas fijas: **«Solicitar asesoramiento»** (cabecera, hero, Soluciones, barra móvil) y **«Quiero energía solar en mi hogar»** (envío del formulario y panel de conversión al final de Instalación).

### 9.3 Enlaces
En el cuerpo de texto: color `--k-fg`, subrayado 1,5 px `--k-underline` con offset de 4 px; los visitados no cambian. En el pie y la navegación, sin subrayado hasta el hover.

### 9.4 Navegación
- **Enlace para saltar**: «Saltar al contenido», primer elemento enfocable; visible al enfocarlo (arriba a la izquierda, fondo `ink-900`, texto `paper-50`).
- **Cabecera de escritorio** (≥ 1080): `position: sticky`, alto 72 px, fondo `paper-50` al 88 % con `backdrop-filter: blur(12px)`. Filete inferior `line` que aparece tras 8 px de scroll. A la izquierda, el bloque del logo. Enlaces: Beneficios · Tecnología · Instalación · Soluciones · Nosotros · Contacto (15 px, 500, `ink-700`). A la derecha, el CTA primario de 44 px. **Activo** (scrollspy): `ink-900` + punto `flame-400` de 6 px bajo el enlace + `aria-current="location"`.
- **Cabecera móvil** (< 1080): alto 60 px; logo (marca 32 px + logotipo 18 px; por debajo de 360 px de ancho, solo la marca y el logotipo de 16 px); botón «Menú» de 44×44 con icono y texto visible.
- **Menú móvil**: hoja a pantalla completa `paper-50`, enlaces en Fraunces de 32 px con numeración mono «01…06», CTA primario a todo el ancho abajo (con `env(safe-area-inset-bottom)`). Atrapa el foco, Esc cierra, bloquea el scroll del body, el foco vuelve al botón al cerrar. Entra con `--dur-slow` (`translateY(-8px)` + opacidad); en movimiento reducido, solo opacidad.
- **Barra CTA móvil**: aparece cuando el hero sale de vista (< 768). Alto 64 px + safe area, fondo `paper-50` al 95 % con blur, botón primario a todo el ancho. Se oculta cuando `#contacto` está en vista, con el menú abierto o con un campo enfocado. `scroll-padding-bottom: 80px` para que el foco nunca quede tapado (WCAG 2.4.11).
- `scroll-padding-top` = alto de la cabecera + 16 px.

### 9.5 Formularios
- Etiqueta encima del campo: 15 px, 600, `ink-900`. Los campos opcionales se agrupan en un `fieldset` con la leyenda «Si quieres, cuéntanos más (opcional)», así no hacen falta asteriscos. Los obligatorios van en «Tus datos».
- Campo: alto 52 px, padding 0 16, `--radius-md`, borde 1,5 px `line-strong`, fondo `white`, texto 17 px. Hover: borde `ink-700`. Foco: borde `cell-600` + anillo global (§10). Error: borde `danger-600`, `aria-invalid="true"` y mensaje debajo (14 px, `danger-600`, icono `alert-circle` 16 px) enlazado con `aria-describedby`. Sin marcas verdes de «válido».
- Ayuda: 14 px `ink-500` bajo la etiqueta (enlazada con `aria-describedby`).
- Prefijos visuales dentro del campo: «Bs» en la factura y «+591» como pista en el teléfono (no editable, `aria-hidden`; el formato se explica en la ayuda).
- Área de texto: 4 filas, crece hasta 8, contador «0/1000» en `caption` (`aria-live="polite"` solo al superar 900).
- Grupo de radio «Canal preferido»: control segmentado de 3 opciones (WhatsApp · Llamada · Correo), cada una ≥ 44 px de alto, `fieldset` + `legend`. Seleccionada: fondo `ink-900`, texto `paper-50`.
- Casilla de consentimiento: nativa con estilo, cuadro de 24 px, borde 1,5 px `line-strong`, marcada con fondo `ink-900` y check `paper-50`. La etiqueta completa es clicable e incluye el enlace a /privacidad.
- Resumen de errores al enviar: caja `danger-100` con borde izquierdo de 3 px `danger-600`, título «Revisa {n} campos antes de enviar:» y enlaces a cada campo. Recibe el foco (`tabindex="-1"`).
- Envío: botón primario `lg`, a todo el ancho en móvil y con mínimo 280 px en escritorio. Microcopy debajo en `caption`. Doble envío bloqueado (deshabilitado + `aria-busy`).
- Éxito: el formulario se sustituye por el panel de éxito (ver dirección creativa §4.8) y el foco pasa a su título.

### 9.6 Insignias de estado (CRM)
Alto 26 px, `--radius-pill`, padding 0 10, 13 px 600, **icono además del color**:
| Estado | Fondo / texto | Icono Lucide |
|---|---|---|
| Nuevo | `blue-100` / `blue-800` | `circle-dot` |
| Contactado | `amber-100` / `amber-800` | `phone-outgoing` |
| Interesado | `leaf-100` / `leaf-700` | `circle-check` |
| No interesado | `stone-100` / `stone-700` | `circle-slash` |

### 9.7 Tabs (modalidades)
Lista de pestañas con subrayado activo de 2 px `flame-500` y texto `ink-900` 600; las inactivas en `ink-700`. Patrón ARIA tabs: flechas ←/→, Home y End, activación manual con Enter o Espacio. En < 768 las pestañas se apilan como botones de ancho completo (sin scroll horizontal).

### 9.8 Navegador de etapas y controles 3D
- **HUD** sobre el canvas, arriba a la izquierda: `label` «ETAPA 04 / 08» + arco solar de 160×64 (120×48 en móvil) con 8 marcas; el tramo completado es una línea continua `flame-500` de 2 px y el punto solar marca la etapa actual.
- **Navegador**: `ol` de 8 botones con forma de celda (28×20 visibles, área táctil de 44×44). Completada: degradado de marca. Actual: borde de 2 px `ink-900` y `aria-current="step"`. Pendiente: contorno de 1,5 px `line-strong`. `aria-label="Etapa 4: Montaje estructural"`.
- **Barra de controles** (abajo a la derecha del canvas): «Anterior» y «Siguiente» (botones secundarios `sm` con texto), «Pausar animación»/«Reanudar animación» (botón de icono con texto oculto visualmente; `aria-pressed`) y «Ver versión estática» (enlace terciario que fuerza los pósters).
- **Control solar del hero**: `<input type="range">` con la etiqueta visible «Mueve el sol» y los extremos «Mañana» / «Tarde»; pista de 4 px `--k-border-strong`, pulgar de 22 px con el degradado de marca y anillo de foco global. `aria-valuetext` «Media mañana», «Mediodía», etc.
- Región `aria-live="polite"` que anuncia «Etapa 4 de 8: Montaje estructural».

### 9.9 Nota honesta
Bloque `paper-100`, borde izquierdo de 3 px `flame-500`, `--radius-sm` a la derecha, padding 20×24, título `h4` + cuerpo `small`. Máximo uno por sección.

### 9.10 CRM: tabla, cajón, diálogo, toast, estados vacíos
- **Tabla**: cabecera fija (`label` mono `ink-500` sobre `paper-50`, filete inferior `line`). Filas de 56 px con filete `line`, hover `paper-100`; seleccionada con `paper-100` + barra izquierda de 3 px `flame-500`. Toda la fila es activable (un `button` en la celda del nombre para teclado, con el área ampliada a la fila). Números y fechas en `data` mono alineados a la derecha.
- **Cajón de detalle**: 520 px desde la derecha (100 % en < 768), fondo `white`, `--shadow-float`, entra con `translateX` en `--dur-slow` y sale en 240 ms. Es un diálogo modal con foco atrapado; Esc cierra; el foco vuelve a la fila; la URL refleja `?id=`.
- **Diálogo de confirmación**: 440 px, `--radius-lg`, telón `rgb(11 24 41 / .45)`. El foco inicial va a «Cancelar». No se usan `alert`, `confirm` ni `prompt` del navegador.
- **Toast**: abajo a la derecha (abajo y centrado en móvil), `ink-900` con texto `paper-50`, 15 px, 4 s, `role="status"`. Los errores usan `danger-600` y no se cierran solos.
- **Esqueleto de carga**: filas `paper-100` con pulso de opacidad 1,2 s (estático con movimiento reducido).
- **Vacío**: icono de celda 2×2 en línea + título `h4` + texto `small`, centrado en el área de la tabla, nunca datos de ejemplo.

---

## 10. Accesibilidad (WCAG 2.2 AA, requisito de aceptación)

- `lang="es-BO"`. Landmarks `header`, `nav` (`aria-label="Principal"`), `main`, `footer`. Un solo H1 por página y jerarquía sin saltos.
- **Foco visible global**: `outline: 2px solid var(--k-focus); outline-offset: 3px; border-radius` heredado. Contraste ≥ 3:1 con el fondo adyacente (`cell-600` sobre papel: 6,62; `sun-300` sobre noche: 12,94). Nunca `outline: none` sin sustituto. Usar `:focus-visible`.
- El foco nunca queda oculto bajo la cabecera, la barra CTA móvil ni los overlays del canvas (2.4.11).
- Áreas táctiles: ≥ 44×44 en controles primarios y ≥ 24×24 en todos (2.5.8).
- El color nunca es el único portador de información (insignias con icono, errores con texto, etapas con número).
- Canvas 3D: `aria-hidden="true"` y `role="presentation"`. Toda la información está en el DOM. Las etiquetas 3D duplican texto y son `aria-hidden`.
- Hay alternativa sin arrastre (2.5.7) para todo: la rotación del módulo se hace con botones y el sol, con un `range`.
- Reflujo a 320 px y zoom al 200 % sin pérdida (1.4.10). Espaciado de texto ajustable sin recortes (1.4.12).
- `@media (forced-colors: active)`: los botones conservan un borde de 1 px transparente visible, el degradado se sustituye por `ButtonFace`/`ButtonText` y el foco usa `Highlight`.
- Formularios: etiquetas visibles, `autocomplete` (`name`, `tel`, `email`), errores junto al campo y en el resumen, sin límites de tiempo.
- Regiones vivas: estado del envío, toasts, etapa 3D actual y diapositiva actual en presentación.

---

## 11. Presupuestos de rendimiento

| Métrica | Objetivo |
|---|---|
| LCP (elemento: H1 del hero o póster) | ≤ 2,0 s escritorio · ≤ 2,5 s móvil (Lighthouse móvil) |
| CLS | ≤ 0,05 (contenedores 3D con alto/aspecto reservado) |
| INP | ≤ 200 ms; ninguna tarea larga > 50 ms al montar la escena (generar texturas por partes) |
| HTML + CSS crítico | ≤ 50 KB gz |
| JS inicial sin 3D | ≤ 160 KB gz |
| Chunk 3D (three + R3F + drei usado + escena) | ≤ 320 KB gz, cargado de forma diferida tras el LCP y solo en los niveles A/B |
| Fuentes | ≤ 130 KB (precarga ≤ 100 KB) |
| Póster del hero | AVIF ≤ 180 KB a 1920 · ≤ 90 KB a 900; WebP de respaldo |
| Pósters de etapa | ≤ 80 KB AVIF cada uno, diferidos |
| Llamadas de dibujo | ≤ 150 escritorio · ≤ 80 móvil |
| Triángulos | ≤ 300k escritorio · ≤ 150k móvil |
| Memoria GPU (texturas + sombras) | ≤ 64 MB escritorio · ≤ 32 MB móvil |
| DPR | escritorio [1, 1,75] · móvil [1, 1,5] |
| FPS | mediana ≥ 50 en transiciones (escritorio de referencia: M1/M2 o Iris Xe a 1440×900) · ≥ 30 en Android medio; si no se alcanza, se baja de nivel |
| Lighthouse | Rendimiento ≥ 85 móvil / ≥ 95 escritorio · Accesibilidad ≥ 98 · Buenas prácticas ≥ 95 |
| Terceros | 0 peticiones a dominios externos en `/`, `/presentacion` y `/admin` (fuentes, HDRI, analítica) |

---

## 12. Bloque de tokens (copiar a `tokens.css`; compatible con `@theme` de Tailwind v4)

```css
:root {
  /* Primitivos */
  --color-paper-50:#FBF7F0; --color-paper-100:#F4ECDF; --color-paper-200:#E9DDCA; --color-white:#FFFFFF;
  --color-ink-900:#1B1612; --color-ink-700:#463C33; --color-ink-500:#6B5E52;
  --color-line:#DDD1BD; --color-line-strong:#8A7C6C;
  --color-sun-300:#FDDA26; --color-sun-400:#FDBE17;
  --color-flame-400:#FF790C; --color-flame-500:#F4520A; --color-flame-700:#B83A06; --color-flame-800:#8F2E05;
  --color-cell-400:#2A93E2; --color-cell-500:#2679BD; --color-cell-600:#1559A0; --color-cell-800:#0E3A6B;
  --color-night-950:#08121F; --color-night-900:#0B1829; --color-night-800:#10233A; --color-night-700:#1A3352;
  --color-mist-300:#AFC0D3; --color-mist-400:#8FA3BA;
  --color-leaf-700:#256B40; --color-leaf-100:#E2F0E6;
  --color-danger-600:#B42318; --color-danger-100:#FCE9E7;
  --color-amber-800:#6E4300; --color-amber-100:#FCEFC7;
  --color-blue-800:#0E3A6B; --color-blue-100:#E1EDF9;
  --color-stone-700:#4A4540; --color-stone-100:#ECE6DE;
  --gradient-amanecer: linear-gradient(100deg, #F4520A 0%, #FF790C 48%, #FDBE17 100%);

  /* Semánticos (superficie clara) */
  --k-bg:var(--color-paper-50); --k-bg-alt:var(--color-paper-100); --k-surface:var(--color-white);
  --k-fg:var(--color-ink-900); --k-fg-2:var(--color-ink-700); --k-fg-3:var(--color-ink-500);
  --k-border:var(--color-line); --k-border-strong:var(--color-line-strong);
  --k-accent-text:var(--color-flame-800); --k-underline:var(--color-flame-500); --k-focus:var(--color-cell-600);

  /* Tipografía */
  --font-display:"Fraunces", ui-serif, "Iowan Old Style", "Palatino Linotype", Georgia, serif;
  --font-sans:"Instrument Sans", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --font-mono:"IBM Plex Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  --text-display:clamp(2.75rem, 1.55rem + 5vw, 6rem);      --text-display--line-height:1;
  --text-h1:clamp(2.25rem, 1.6rem + 2.6vw, 3.75rem);       --text-h1--line-height:1.05;
  --text-h2:clamp(2rem, 1.45rem + 2.2vw, 3.5rem);          --text-h2--line-height:1.06;
  --text-h3:clamp(1.5rem, 1.3rem + 0.8vw, 2rem);           --text-h3--line-height:1.15;
  --text-h4:1.25rem;                                        --text-h4--line-height:1.3;
  --text-lead:clamp(1.125rem, 1.05rem + 0.35vw, 1.375rem); --text-lead--line-height:1.5;
  --text-body:clamp(1rem, 0.97rem + 0.15vw, 1.0625rem);    --text-body--line-height:1.6;
  --text-small:0.9375rem; --text-caption:0.875rem; --text-label:0.75rem; --text-data:0.9375rem;

  /* Espacio */
  --space-1:4px; --space-2:8px; --space-3:12px; --space-4:16px; --space-5:20px; --space-6:24px; --space-7:32px;
  --space-8:40px; --space-9:48px; --space-10:64px; --space-11:80px; --space-12:96px; --space-13:128px; --space-14:168px;
  --section-pad:clamp(80px, 11vw, 168px);
  --container:1360px; --page-pad:clamp(20px, 4vw, 56px);
  --header-h:72px;

  /* Breakpoints */
  --breakpoint-sm:30rem; --breakpoint-md:48rem; --breakpoint-lg:67.5rem; --breakpoint-xl:85rem; --breakpoint-2xl:100rem;

  /* Forma */
  --radius-xs:4px; --radius-sm:6px; --radius-md:10px; --radius-lg:16px; --radius-xl:28px; --radius-pill:999px;
  --shadow-soft:0 1px 2px rgb(27 22 18 / .06), 0 1px 1px rgb(27 22 18 / .04);
  --shadow-lift:0 10px 28px -12px rgb(27 22 18 / .22), 0 2px 6px rgb(27 22 18 / .06);
  --shadow-float:0 28px 64px -20px rgb(11 24 41 / .38), 0 4px 12px rgb(11 24 41 / .10);
  --shadow-glow:0 10px 28px -10px rgb(244 82 10 / .55);

  /* Movimiento */
  --dur-instant:80ms; --dur-fast:140ms; --dur-base:220ms; --dur-slow:360ms; --dur-reveal:640ms; --dur-camera:1200ms; --dur-build:1600ms;
  --ease-out-soft:cubic-bezier(.22, 1, .36, 1); --ease-in-out:cubic-bezier(.65, 0, .35, 1); --ease-in:cubic-bezier(.55, 0, 1, .45);

  /* Capas */
  --z-raised:10; --z-canvas-overlay:20; --z-header:100; --z-mobile-cta:110; --z-drawer:200; --z-modal:300; --z-toast:400; --z-skip:500;
}
@media (max-width: 1079.98px) { :root { --header-h:60px; } }

[data-surface="night"] {
  --k-bg:var(--color-night-900); --k-bg-alt:var(--color-night-800); --k-surface:var(--color-night-800);
  --k-fg:var(--color-paper-50); --k-fg-2:var(--color-mist-300); --k-fg-3:var(--color-mist-400);
  --k-border:rgb(175 192 211 / .22); --k-border-strong:var(--color-mist-400);
  --k-accent-text:var(--color-sun-400); --k-underline:var(--color-sun-400); --k-focus:var(--color-sun-300);
  background:var(--k-bg); color:var(--k-fg);
}

html { background:var(--k-bg); color:var(--k-fg); font-family:var(--font-sans); scroll-padding-top:calc(var(--header-h) + 16px); }
:focus-visible { outline:2px solid var(--k-focus); outline-offset:3px; }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration:.01ms !important; animation-iteration-count:1 !important; transition-duration:.01ms !important; scroll-behavior:auto !important; }
}
```
La clase `.reduce-motion` en `<html>` (interruptor del pie) aplica las mismas reglas que la media query.
