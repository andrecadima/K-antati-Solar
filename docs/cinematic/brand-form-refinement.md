# Refinamiento de marca y formulario — «Primera luz»

Iteración acotada por el feedback de Andre. **Solo presentación**: no tocar `LeadForm` (lógica), `/api/leads`, CRM, DB, idempotencia, 3D ni el resto de secciones. El original (`/Users/andrecadima/orca/K-antati-Solar`, :3100) y los archivos actuales de `public/brand/` quedan intactos, porque `/admin` y `shared.tsx` los siguen usando.

Qué se resuelve:
- Logo sin placa blanca y con más presencia, mediante un componente reutilizable.
- Nosotros compuesto con la marca, en lugar del sello de 48 px pegado bajo el texto.
- La tarjeta del formulario vuelve a ser la del original aprobado.

---

## 1. Activos transparentes (code-native, arte exacto)

Diagnóstico medido:
- `lockup.png` (845×649, RGB) es un recorte exacto de `logo-kantati.png` a la misma resolución: histograma idéntico y el mismo desplazamiento (90, 175).
- `wordmark.png` es la franja inferior de ese mismo recorte.
- `mark.png` es una reducción a 180 px.
- El fondo es blanco limpio (ruido ≤ 4/255).
- **Fuente única: `public/brand/lockup.png`.** No usar image_gen. No redibujar.

**Script nuevo `scripts/brand-alpha.mjs`** (sharp ya está instalado y lo usa `cinematic-posters.mjs`). Procesa el buffer `raw` RGB y, por píxel, calcula `a = max(255−R, 255−G, 255−B) / 255`:

| Caso | Condición | Salida |
|---|---|---|
| Fondo | `a < 0.02` | transparente |
| Casi blanco | `0.02 ≤ a < 0.16` | `F` = píxel de mayor `a` en ventana 9×9. Si `a(F) < 0.5` → transparente (ruido aislado). Si no → RGB = `F`, α = `min(1, a/a(F))` |
| Núcleo | `a ≥ 0.16` y ningún «casi blanco» en 5×5 | **RGB original exacto**, α = 255 |
| Borde | `a ≥ 0.16` con algún «casi blanco» en 5×5 | `F` = vecino 9×9 no casi blanco de mayor `a`, priorizando núcleo. RGB = `F`, α = `min(1, a/a(F))` |

Es una descontaminación de bordes: el interior conserva píxel a píxel los colores oficiales, y solo se reconstruye el antialias. Los blancos internos (las juntas entre celdas, el filete entre el sol y el módulo y los contraojos de a/o) pasan a ser transparentes. Sobre noche se leen como recortes del fondo, que es el comportamiento estándar de una versión transparente. Lo validé con una prueba desechable fuera del repo: limpio sobre noche y sobre cal, sin halo.

Primero se hace la descontaminación sobre `lockup.png` completo y después se recorta. Salida en `public/brand/alpha/`:

| Archivo | Recorte (left, top, w, h) | Tamaño final | Uso |
|---|---|---|---|
| `kantati-mark.png` (máster) | 145, 10, 555, 497 | 555×497 | archivo |
| `kantati-mark-180.webp` | ídem | 201×180 | firma |
| `kantati-wordmark.png` / `.webp` | 9, 535, 826, 105 | 826×105 | firma |
| `kantati-lockup.png` / `.webp` | 9, 10, 826, 630 | 826×630 | Nosotros |
| `kantati-lockup-420.webp` | ídem | 420×320 | móvil y presentación |

- WebP: `{quality: 92, alphaQuality: 100, effort: 6}`.
- PNG: sin pérdida.
- Redimensionar con sharp (premultiplica el alfa) **después** de descontaminar.
- Proporciones: marca 1.117, wordmark 7.867, lockup 1.311.

**El script debe imprimir y cumplir:**
- 0 píxeles de núcleo con RGB distinto del original.
- Error medio de componer el resultado sobre `#fff` frente al original ≤ 2.5/255 (la prueba dio 1.73).
- ≤ 20 «motas» (α > 40 sin α > 200 a 3 px; la prueba dio 13).
- `hasAlpha: true` y esquinas con α = 0.

## 2. Componente `src/components/cinematic-brand.tsx`

Componente sin `"use client"`. Siempre usa los activos de `alpha/`. Nunca se escribe «K’antati Solar» en CSS como sustituto del logo.

```tsx
<BrandFirma labelled?: boolean /* true → role="img" aria-label="K’antati Solar" */ priority?: boolean />
// <span class="cx-brand cx-brand--firma"><img.cx-brand-mark alt=""><img.cx-brand-word alt=""></span>
<BrandLockup sizes: string alt="K’antati Solar" lazy?: boolean />
// <img class="cx-brand-lockup" srcset="…-420.webp 420w, kantati-lockup.webp 826w">
```

- La **firma** es la marca oficial y el wordmark oficial uno al lado del otro. Es una composición de piezas oficiales, sin deformar ninguna.
- El **lockup** es el logo oficial apilado, tal cual.
- Dentro de un enlace con `aria-label`, usar `labelled={false}` para que el nombre no se anuncie dos veces.

```css
.cx-brand{--brand-h:44px;display:inline-flex;align-items:center;gap:calc(var(--brand-h)*.28);line-height:0;position:relative}
.cx-brand-mark{height:var(--brand-h);width:auto}
.cx-brand-word{height:calc(var(--brand-h)*.5);width:auto;transform:translateY(calc(var(--brand-h)*.04))}
/* Interacción: línea de «primera luz» bajo el nombre, en hover o foco del enlace */
.cx-brand--firma::after{content:"";position:absolute;left:calc(var(--brand-h)*1.397);right:0;bottom:calc(var(--brand-h)*.1);height:1px;background:var(--cx-sol-500);transform:scaleX(0);transform-origin:left;transition:transform .32s var(--cx-ease)}
a:hover>.cx-brand--firma::after,a:focus-visible>.cx-brand--firma::after{transform:scaleX(1)}
@keyframes cx-brand-rise{from{opacity:0;transform:translateY(28%);clip-path:inset(0 0 28% 0)}to{opacity:1;transform:none;clip-path:inset(0)}}
```

Hay que **eliminar** las reglas que redimensionarían las imágenes nuevas: `.cx-nav img` (182 y 1059), `.cx-menu-top img` (235 y 1082), `.cx-footer img` (944), `.cx-deck-brand img` (1350) y `.cx-about-copy img` (745).

## 3. Aplicaciones (H = alto de la marca; wordmark = 0.5 H; separación = 0.28 H)

| Contexto | ≥ 768 px | < 768 px | Notas |
|---|---|---|---|
| Barra, estado inicial (scrollY ≤ 24) | H 60 → ≈ 320 px de ancho; barra de 104 px | H 40 → ≈ 213 px; barra de 76 px | La marca abre la landing |
| Barra compacta (scrollY > 24) | `scale(.7333)` → H 44, ≈ 234 px; barra de 72 px | `scale(.9)` → H 36, ≈ 192 px; barra de 64 px | El wordmark (22/18 px) ≥ el actual |
| Menú (`.cx-menu-top`) | igual al estado de la barra | igual | Sin salto al abrir |
| Presentación, cap. 1 | H `clamp(48px,4.2vw,72px)` | H 40 | arriba a 24/16 px |
| Presentación, cap. 2–4 | `scale(.667)` | `scale(.85)` | funciona sobre noche y sobre cal (cap. 2) |
| Presentación, cap. 5 | firma oculta, lockup centrado | ídem | cierre |
| Pie | H 60 | H 44 | la página cierra con la firma con la que abrió |

**Barra y hero (`cinematic-nav.tsx`)**
- En el `scroll` existente, añadir `compact = scrollY > 24` y ponerlo en `data-scale="hero|compact"` del `<header>` y del `<dialog>`.
- Dentro del `<a href="#inicio" aria-label="K’antati Solar, inicio">` va `<BrandFirma labelled={false} priority/>`.
- CSS:
  - `.cx-nav{height:104px;transition:background .25s,height .36s var(--cx-ease)}`
  - `.cx-nav[data-scale=compact]{height:var(--cx-nav-h)}`
  - `.cx-nav .cx-brand{--brand-h:60px;transform-origin:left center;transition:transform .36s var(--cx-ease)}`
  - Valores móviles según la tabla.
- `--cx-nav-h` (72/64) sigue rigiendo `scroll-margin`.
- Entrada al cargar (solo la barra y la esquina de la presentación):
  - la marca hace `cx-brand-rise .9s var(--cx-ease) both`: el sol sale sobre su propia línea de horizonte;
  - el wordmark hace `cx-reveal .8s var(--cx-ease) .18s both`;
  - con `prefers-reduced-motion`, ni animación ni transiciones.
- No competir con el H1: la firma está arriba a la izquierda y el H1 abajo; no se añade nada más al hero.
- Contraste sobre el cielo: subir la primera parada de `.cx-hero-scrim` de `.4` a `.58` y de 18 % a 22 % (y la de móvil, de `.45` a `.58`). Así el naranja del nombre llega a ≈ 3:1 sobre el cielo. En la barra sólida (noche) ya es ≈ 4.5:1.

**Menú**
- `.cx-menu-top` toma el alto de la barra según `data-scale`.
- Lleva `<BrandFirma labelled/>` en la misma posición y escala que en la barra; al abrir, la marca no se mueve.
- No añadir más marca dentro del menú.

**Presentación (`presentation.tsx`)**
- `<main data-chapter={chapter}>`.
- `.cx-deck-brand` contiene `<BrandFirma labelled={false}/>` con `transform-origin:left top` y las escalas de la tabla.
- En `data-chapter="4"`: `opacity:0; visibility:hidden` (transición de 360 ms; la salida sigue en el botón × de los controles).
- El capítulo 5 empieza con `<BrandLockup sizes="170px"/>`:
  - alto `clamp(80px,12svh,128px)`, `display:block; margin:0 auto 40px`;
  - después vienen la etiqueta, el H1, el texto y el botón;
  - la nota pasa a «Cochabamba, Bolivia» (el nombre ya lo dice el lockup).

**Pie (`cinematic-home.tsx`)**
- `<a href="#inicio" aria-label="K’antati Solar, volver al inicio"><BrandFirma labelled={false}/></a>`.
- El lema «Energía solar residencial en Cochabamba.» va a 15 px, `--cx-on-dark-2`, con 20 px por encima.
- `.cx-footer{padding-block:72px 32px;row-gap:40px}`.
- El © va en una fila con `border-top:1px solid var(--cx-line-dark);padding-top:24px`.
- Móvil: `padding-block:56px 28px`.

## 4. Nosotros — «Cartela de lámina»

Idea: en un plano de arquitectura, la cartela es el bloque donde el estudio firma la lámina. Nosotros es la lámina 05, y aquí la marca firma el sitio con el logo oficial completo, a escala y dentro de una estructura de filetes coherente con «Primera luz». Así ocupa con sentido el vacío izquierdo que hoy queda bajo el titular. Los datos de la cartela ya están publicados en el sitio, así que no se añade ninguna afirmación nueva.

```
05 — NOSOTROS
Energía solar pensada para           (H2 máx. 80 px, 2 líneas)
las casas de Cochabamba.

┌─────────────────────────────────┐    Somos K’antati Solar. Unimos equipos
│                                 │    fotovoltaicos y acompañamiento técnico
│        LOCKUP OFICIAL           │    para viviendas unifamiliares de hasta
│        (alto 220–290)           │    dos plantas.
│                                 │
├───────────────┬──────────┬──────┤    Nuestro trabajo empieza entendiendo tu
│ ESPECIALIDAD  │ LUGAR    │LÁMINA│    hogar: evaluamos primero y proponemos
│ Energía solar │Cochabamba│05/06 │    después.
│ residencial   │ Bolivia  │      │
└───────────────┴──────────┴──────┘
```

DOM: tras el `h2`, `div.cx-about-grid` con `div.cx-cartela` (`div.cx-cartela-brand` > `<BrandLockup sizes="(max-width: 767px) 236px, 380px" lazy/>`, y debajo un `dl` con tres `div` de `dt`/`dd`) y `div.cx-about-copy` con los dos párrafos sin cambios. Se elimina el `<img src="/brand/mark.webp">`.

```css
.cx-about h2{font-size:clamp(2.5rem,1rem + 4vw,5rem);max-width:17ch;margin-bottom:clamp(48px,7vw,96px)}
.cx-about-grid{display:grid;grid-template-columns:5fr 6fr;gap:8.33%;align-items:start}
.cx-cartela{border:1px solid var(--cx-line-light)}           /* filete, sin relleno, radio ni sombra */
.cx-cartela-brand{display:grid;place-items:center;padding:clamp(32px,4vw,56px);border-bottom:1px solid var(--cx-line-light)}
.cx-cartela-brand img{height:clamp(220px,19vw,290px);width:auto}
.cx-cartela dl{display:grid;grid-template-columns:1.3fr 1fr .6fr;margin:0}
.cx-cartela dl>div{padding:16px 20px}
.cx-cartela dl>div+div{border-left:1px solid var(--cx-line-light)}
.cx-cartela dt{font:400 12px/1.5 var(--cx-mono);letter-spacing:.12em;text-transform:uppercase;color:var(--cx-grafito-600);margin-bottom:6px}
.cx-cartela dd{margin:0;font:500 15px/1.4 var(--cx-sans);color:var(--cx-tinta-900)}
.cx-about-copy{width:auto;margin:0;padding-top:clamp(32px,4vw,56px);font-size:21px} /* la primera línea alinea con el borde superior del lockup */
@media (max-width:1079px){.cx-about-grid{grid-template-columns:1fr 1fr;gap:40px}.cx-cartela-brand img{height:200px}}
@media (max-width:767px){
  .cx-about h2{font-size:44px;margin-bottom:40px}
  .cx-about-grid{grid-template-columns:1fr}
  .cx-cartela-brand{padding:32px 24px}.cx-cartela-brand img{height:180px}
  .cx-cartela dl{grid-template-columns:1fr 1fr}
  .cx-cartela dl>div:first-child{grid-column:1/-1;border-bottom:1px solid var(--cx-line-light)}
  .cx-cartela dl>div:nth-child(2){border-left:0}
  .cx-about-copy{padding-top:0;font-size:18px}
}
```

El amarillo de «Solar» sobre losa tiene poco contraste, pero es el arte oficial (los logotipos están exentos de WCAG). No se corrige su color.

## 5. Formulario: volver a la tarjeta original aprobada

Referencias: `/tmp/kantati-original-contact-reference.png` y `/tmp/kantati-original-form-mobile.png`. Valores tomados de `src/app/globals.css` (es idéntico en el original) y `tokens.css`. La sección exterior sigue en noche, con su H2 Fraunces, los pasos y la línea de horizonte. **La tarjeta blanca es la original.**

**Eliminar** de `cinematic.css` (líneas del archivo actual; las ediciones las desplazan, así que conviene borrar por selector):
- 798–932 (de `.cx .cx-form-panel` a `.cx .form-success .button`);
- 1026–1028 (`.cx-contact .cx-form-panel`);
- 1288–1301 y 1314–1316 (overrides móviles de panel, rejilla, botón y «Opcional»);
- 1522–1535 y 1652–1654 (overrides de `.kiosk-content`).

Con eso, el kiosko recupera la regla original `.kiosk-content > button { color:white }` + `.button.secondary` sobre el velo de noche.

**Añadir** este bloque. Los valores están fijados porque `.cx p`, `.cx small`, `.cx h3` y `.cx-contact :focus-visible` se filtrarían a la tarjeta:

```css
/* === Formulario original aprobado (solo estilo) === */
.cx .cx-form-panel{padding:0;background:none;border-radius:0}
.cx .lead-form,.cx .form-success{background:#fff;color:#1b1612;border-radius:16px;margin:0;box-shadow:0 1px 2px rgb(27 22 18/.06),0 1px 1px rgb(27 22 18/.04)}
.cx .lead-form{padding:40px;border:0}
.cx .form-success{padding:48px;min-height:0}
.cx .lead-form .eyebrow{display:flex;max-width:none;margin:0 0 28px;font:400 12px/1.5 "IBM Plex Mono",ui-monospace,Menlo,monospace;letter-spacing:.06em;text-transform:uppercase;color:#463c33}
.cx .lead-form fieldset{border:0;padding:0;margin:0 0 24px;min-width:0}
.cx .lead-form legend{padding:0;margin-bottom:20px;font:600 17px/1.4 var(--cx-sans);color:#1b1612}
.cx .lead-form .field{position:relative;display:flex;flex-direction:column;gap:8px;margin-bottom:20px;font:400 15px/1.6 var(--cx-sans);color:#1b1612}
.cx .lead-form .field .optional{position:absolute;top:2px;right:0;font-size:12px;font-weight:400;color:#6b5e52}
.cx .lead-form .field small{font-size:14px;line-height:1.5;color:#6b5e52}
.cx .lead-form input:not([type=checkbox]),.cx .lead-form select,.cx .lead-form textarea{width:100%;max-width:none;min-height:48px;padding:12px;border:1.5px solid #8a7c6c;border-radius:8px;background:#fff;color:#1b1612;font:400 16px/1.5 var(--cx-sans)}
.cx .lead-form textarea{resize:vertical}
.cx .lead-form [aria-invalid=true]{border-color:#b42318}
.cx .lead-form .form-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px}
.cx .lead-form .consent{display:flex;align-items:flex-start;gap:12px;margin:0 0 24px;font-size:14px;line-height:1.6;color:#1b1612}
.cx .lead-form .consent input{width:20px;height:20px;flex-shrink:0;margin:3px 0 0;accent-color:#1559a0}
.cx .lead-form .consent a{text-decoration:underline}
.cx .lead-form>.button.primary{display:flex;width:100%;align-items:center;justify-content:center;gap:16px;min-height:48px;padding:14px 22px;border:1px solid transparent;border-radius:10px;font:600 15px/1.35 var(--cx-sans);text-align:center;color:#1b1612;background:linear-gradient(100deg,#f4520a,#ff790c 48%,#fdbe17);box-shadow:inset 0 0 0 1px #1b16121f,inset 0 1px #ffffff60;transition:transform .2s,box-shadow .2s}
.cx .lead-form>.button.primary:hover{transform:translateY(-1px);box-shadow:0 10px 28px -10px rgb(244 82 10/.55)}
.cx .lead-form>small{display:block;margin-top:16px;font-size:14px;line-height:1.5;color:#6b5e52}
.cx .lead-form .error{font-size:14px;color:#b42318}
.cx .lead-form .error-summary{margin:0 0 24px;padding:16px;border-left:3px solid #b42318;border-radius:0;background:#fce9e7;color:#b42318;font-size:15px}
.cx .form-success>svg{color:#256b40;margin-bottom:24px}
.cx .form-success h3{margin:0 0 16px;font:540 clamp(26px,2.4vw,36px)/1.07 Fraunces,Georgia,serif;letter-spacing:-.025em;color:#1b1612}
.cx .form-success p{color:#463c33}
.cx .form-success .button.secondary{display:inline-flex;align-items:center;gap:16px;min-height:48px;padding:14px 22px;border:1px solid #8a7c6c;border-radius:10px;background:transparent;color:#1b1612;font:600 15px/1.35 var(--cx-sans)}
.cx .lead-form :focus-visible,.cx .form-success :focus-visible{outline:2px solid #1559a0;outline-offset:3px}
@media (max-width:1079px){.cx-contact-grid{grid-template-columns:1fr}.cx-contact .lead-form,.cx-contact .form-success{max-width:680px}}
@media (max-width:767px){.cx .lead-form{padding:28px 22px}.cx .form-success{padding:32px 22px}.cx .lead-form .form-grid{display:block}}
@media (max-width:360px){.cx .lead-form{padding:24px 16px}}
```

- El *spinner* original de `aria-busy` (`globals.css` 1811) sigue funcionando; no se toca.
- El botón en móvil queda centrado y puede ocupar dos líneas, como en la captura original (se elimina el `space-between` cinematográfico).
- La etiqueta de la sección pasa de «06 — TU PRÓXIMO PASO» a **«06 — CONTACTO»**, como en el original («LÁMINA 06 · CONTACTO»). Así deja de repetirse el *eyebrow* de la tarjeta («TU PRÓXIMO PASO HACIA EL SOL»), que se mantiene.
- No cambian `lead-form.tsx`, sus nombres de campo, la validación, la `Idempotency-Key` ni la API.

## 6. Aceptación (breve)

**Capturas** en `output/cinematic/refinement/`, contra el servidor :3001:
1. `desktop-hero-top` y `desktop-hero-compact` (scroll de 200 px), a 1440×900.
2. `mobile-hero` y `mobile-menu`, a 390×844.
3. `desktop-nosotros` y `mobile-nosotros`.
4. `desktop-contacto` (junto a la referencia original) y `mobile-form`.
5. `form-error` (envío vacío) y `form-success`.
6. `presentation-1`, `presentation-2` (fondo cal), `presentation-5` y `presentation-kiosk-form`.
7. `desktop-footer`.
8. `brand-zoom`: recorte al 200 % de la firma sobre noche y sobre cal.

**Verificar**
- El script de §1 imprime métricas dentro de umbral.
- Ningún componente cinematográfico referencia `/brand/wordmark.webp` ni `/brand/mark.webp`: `grep` en `cinematic-nav`, `cinematic-home` y `presentation`.
- Ningún rectángulo blanco alrededor del logo en ninguna captura, y ningún halo claro en `brand-zoom`.
- A 360 px no hay scroll horizontal, y firma + «Menú» caben.
- Con `prefers-reduced-motion`, no hay entrada ni transición de la marca.
- `tests/journeys.e2e.ts` pasa: envío, idempotencia y registro en `/admin`.
- `git diff --stat` no incluye `lead-form.tsx`, `src/app/api/**`, `src/lib/**` ni `public/brand/*.png|webp` (solo `public/brand/alpha/`).

## 7. No hacer
- No generar ni retocar el logo con IA, no reescribir el nombre en una tipografía parecida y no recolorearlo.
- No dar al logo placas, cápsulas ni fondos claros detrás. La cartela es solo un filete.
- No añadir afirmaciones de negocio. Si el cliente confirma el significado del nombre (posible relación con «amanecer»), podría sumarse a la cartela más adelante, **no ahora**.
