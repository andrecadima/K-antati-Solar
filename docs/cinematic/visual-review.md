# Revisión visual — «Primera luz» (una pasada)
11 nov 2026 · Claude Code `claude-opus-5-5` (Opus 5.5) como dirección creativa · Orca task `task_998604d0d8bd`, dispatch `ctx_0d3bcd435d2e`.
Modelo: coincide con el solicitado. El nivel de esfuerzo «xhigh» no se puede verificar desde dentro de la sesión; no consta ninguna discrepancia.
Alcance: QA visual sobre capturas reales de producción (3005). No se tocó código, assets, Git, servidores ni bases. Solo se leyó código para confirmar la causa de C1 y de S2/S3.

## 1. Evidencia: capturas abiertas con la herramienta de imagen
**Requeridas (15/15):** `desktop-hero`, `mobile-hero`, `desktop-tecnologia`, `desktop-module-back`, `desktop-install-4`, `desktop-install-5`, `desktop-install-6`, `mobile-install-2`, `mobile-install-4`, `desktop-servicios`, `desktop-contacto`, `form-success`, `admin-persisted`, `presentation-install-4`, `presentation-5`.
**Adicionales (8):** `desktop-install-1`, `desktop-install-2`, `desktop-install-3`, `mobile-tecnologia`, `mobile-install-5`, `desktop-nosotros`, `no-webgl`, `presentation-1`. También el activo `public/cinematic/services-maqueta.webp`.
**No abiertas en esta pasada:** `reduced-motion`, `webkit-mobile`, `form-error`, `mobile-install-1/3/6`, `mobile-nosotros/servicios/contacto`, `presentation-2…4` y `mobile-module-back`. Su resultado técnico consta en `verification.md`; no se revisaron visualmente aquí.

## 2. Veredicto: **ACEPTACIÓN CONDICIONADA**
- **Para comparación interna lado a lado con el original (3100): aceptada ya.** La dirección se lee con claridad:
  - hero editorial con la casa a la derecha;
  - ritmo de superficies noche / cal / losa;
  - una instalación en seis etapas coherente (la misma casa, la luz pasa de la mañana a la tarde dorada, el carril con arco y las marcas son consistentes);
  - presentación de cinco capítulos limpia;
  - formulario → éxito → CRM persistido (`admin-persisted`: lead «Ensayo Cinemático», estado Nuevo).
- **Para demostrarla a terceros:** antes, aplicar **C1** (un cambio de una línea). Es la única colisión visible en un recorrido primario.
- **No hay motivo de rechazo.** No falta contenido, ningún texto es ilegible, no se rompe ningún flujo y no se ve ninguna afirmación deshonesta (en todas las imágenes aparece «Representación ilustrativa»).

| Criterio | Resultado |
|---|---|
| Composición | Buena. Hero: H1 en el tercio izquierdo y casa en el derecho. Etapas: texto en las columnas 1–5 sobre el scrim, sujeto a la derecha. Contacto y presentación: los mejores encuadres. |
| Legibilidad | Correcta en todas las capturas, salvo la colisión de C1. El scrim izquierdo sostiene bien el texto sobre la 3D. |
| Jerarquía | Clara: etiqueta mono → Fraunces display → sans → CTA naranja. Servicios: los verbos en Fraunces funcionan. |
| Continuidad | Hero ≈ etapa 1 (mismo modelo y encuadre): el salto se lee como una misma historia. Etapa 6 cierra en la tarde dorada, como estaba previsto. |
| Navegación | Barra mínima correcta y sólida tras el hero. Falla solo en la posición exacta de ancla `#tecnologia` en escritorio (C1). |
| Encuadres 3D | Etapas 1, 3, 4 y 6: buenos. Etapa 2: la zona útil apenas se ve. Etapa 5: cables y cajas poco legibles (S4). |
| Claridad comercial | Alta en hero, tecnología, instalación 4/6, contacto y presentación. La más débil es la imagen provisional de Servicios (S1). |

## 3. Correcciones críticas (exactas)
**C1 — La barra sigue transparente al llegar a `#tecnologia` y el pie del hero se monta sobre ella (escritorio).**
- Evidencia: `desktop-tecnologia.png`. «01 / 06», el arco y «Representación ilustrativa» se superponen a «Asesoramiento ↗» y «Menú».
- Se alcanza con el propio indicador «DESLIZA», con Menú → Tecnología y con cualquier ancla que deje el hero a menos de 72 px.
- Causa: `src/components/cinematic-nav.tsx:16` usa `window.scrollY > window.innerHeight - 70`, pero el ancla deja `scrollY = innerHeight - 72` (`scroll-margin-top: var(--cx-nav-h)`, 72 px en escritorio). 828 > 830 es falso. En móvil (64 px) no ocurre.
- Corrección: el umbral tiene que incluir la altura real de la barra. Mínima: `setSolid(window.scrollY > window.innerHeight - 80)`. Robusta: `setSolid(document.getElementById("inicio")!.getBoundingClientRect().bottom <= headerHeight + 1)`.
- Aceptación: en 1440×900, al abrir `/#tecnologia` y al pulsar «DESLIZA», la barra se ve sólida y no asoma ningún texto del hero. Volver a capturar solo `desktop-tecnologia.png`.

No hay otras correcciones críticas.

## 4. Sugerencias no bloqueantes (por valor/coste)
- **S1 Imagen provisional de Servicios.** Con su encuadre 4:5 se ve sobre todo el tanque negro en una esquina (`desktop-servicios`). No comunica equipo ni servicio. Hasta tener A2: apuntar `cinematicAssets.services` a un recorte 4:5 de `install-4.webp` o `install-6.webp` (módulos en el techo), o centrar `object-position` en la losa con la zona útil.
- **S2 Mono con respaldo Courier.** `--cx-mono` (`cinematic.css:24`) es `"IBM Plex Mono", monospace`, y Plex se carga a los 3,5 s (`deferred-font.tsx`). Durante la primera impresión, la etiqueta del hero, «720 W / N-Type / Bifacial» y los índices salen en Courier; se ve en `desktop-hero`, `desktop-tecnologia`, `form-success` y `no-webgl`. Basta con reutilizar la pila de `tokens.css:65`: `"IBM Plex Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace`. No cambia el LCP.
- **S3 Wordmark y sello con placa blanca.** Todos los archivos de `public/brand/` son RGB opacos (sin canal alfa). Sobre la barra noche aparecen como una pegatina blanca, igual que el sello en Nosotros. No hay que redibujarlos: pedir al cliente una versión con transparencia (PNG o SVG). Mientras tanto, dar a la placa un relleno y un radio intencionados (p. ej. `padding: 4px 8px; border-radius: 2px`) para que se lea como una decisión.
- **S4 Legibilidad de las etapas 2 y 5.**
  - Etapa 2: el contorno de la zona útil es de 1 px y casi invisible, sobre todo en `mobile-install-2`. Subir a unos 2 px y el relleno al 14 %.
  - Etapa 5: los trazos DC/AC son hilos de 1 px y las cajas, bloques mudos. Dar a los conductos un grosor visible (tubo de 3–4 px en pantalla) y, si se quiere, una leyenda HTML mínima «DC · Inversor · AC» bajo el microtexto.
- **S5 Silueta de montaña.** Se lee como una duna o un muro beige grande (hero y etapas 1 y 6). La dirección pedía una silueta baja y ancha `#A9B0B8`, fundida con la niebla: bajarla y enfriarla.
- **S6 Detalles de maquetación.**
  - En el hero de escritorio y en `presentation-1`, el final de «comienza» roza el tejado del garaje: limitar el H1 a unos 12ch o abrir un poco el encuadre.
  - La franja «Módulos → … → Tablero de tu casa» se parte en dos líneas: `white-space: nowrap` por ítem o ancho completo.
  - En Contacto se repite «Tu próximo paso» (eyebrow de la sección + eyebrow del formulario).
  - `desktop-install-4` está capturada a mitad del descenso: el módulo 1 se solapa con el 2. En la presentación (`presentation-install-4`) los cuatro quedan asentados; conviene capturar con p ≥ 0,7.

## 5. Limitaciones conocidas (no motivan rechazo)
- **Higgsfield:** el MCP estaba conectado, pero con 0 créditos (A1/A2 necesitan ≥ 7, según estimación). No hay imágenes generadas. El hero y Servicios usan renders 3D procedurales provisionales, rotulados «Representación ilustrativa», como prevé `asset-plan.md` §6. La calidad fotográfica y editorial prevista para el hero y Servicios depende de A1/A2; `cinematicAssets` ya permite cambiarlas sin rehacer layouts.
- **Modelos externos:** no existen `.blend` ni `.glb`. La geometría es la procedural Three/R3F del proyecto y no se atribuye a Blender, correctamente. El acabado low-poly es coherente, pero no es arquitectónico-fotográfico.
- **Rendimiento:** el LCP móvil medido es de 2,988 s y no cumple el objetivo de 2,5 s. Ya está documentado; esta revisión no pide más optimización.
- La validación en el equipo y la pantalla reales de la feria sigue pendiente.
