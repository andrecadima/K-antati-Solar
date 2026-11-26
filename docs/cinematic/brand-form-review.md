# Revisión final — marca y formulario

Revisión visual acotada al feedback de Andre: logo con más presencia, sin el rectángulo blanco, la marca mejor integrada en Nosotros y el formulario con la apariencia del original. Encargo de Orca: task `task_c2933532f68c`, dispatch `ctx_a69feceb6b5c`. Contrasté lo implementado (`brand-form-implementation.md`) con lo propuesto (`brand-form-refinement.md`).

**Método.** Abrí con la herramienta de imagen las capturas reales de :3001 que hay en `output/cinematic/refinement/` y amplié los recortes de la marca (×3 y ×4). **No hice revisión en vivo** ni repetí tests. Para el resultado técnico (build, 8 E2E, overflow de 320 a 1920 px, WebKit, hashes del original) me baso en lo que informa Codex, más `browser-report.json`, que leí.

## Evidencias abiertas

- **Obligatorias:** `desktop-hero-top`, `mobile-hero`, `mobile-menu`, `desktop-nosotros`, `desktop-contacto`, `desktop-form`, `mobile-form`, `presentation-5` y `webkit-mobile-hero`.
- **Opcionales:** `desktop-hero-compact`, `desktop-footer`, `mobile-nosotros`, `presentation-1`, `presentation-2`, `presentation-kiosk-form`, `form-error`, `form-success`, `brand-zoom-night`, `brand-zoom-cal` y `brand-compositor-proof`.
- **Referencias del original aprobado:** `/tmp/kantati-original-contact-reference.png` y `/tmp/kantati-original-form-mobile.png`.

## Veredicto: **ACEPTADO**

No hay ningún defecto que bloquee lo que se pidió.

| Petición | Evidencia | Resultado |
|---|---|---|
| Logo con más presencia | Firma de 320×60 px en escritorio, 213×40 en móvil y 192×36 a 320 y 360 px (`browser-report.json`). Compacta de 44 px al desplazarse. Pie a 60 px. Presentación: cap. 1 grande, cap. 2 reducida sobre cal, cap. 5 con lockup centrado. | Cumple. Abre la página con claridad y no compite con el H1. |
| Sin rectángulo blanco | No aparece en ningún contexto: hero, menú, barra sólida, Nosotros, pie, presentación sobre noche y sobre cal, WebKit. Los zooms ×4 lo confirman. | Cumple. |
| Marca integrada en Nosotros | Cartela con filete: lockup oficial a ~290 px, más Especialidad / Lugar / Lámina 05/06. H2 en dos líneas en escritorio. En móvil se apila sin desbordar. | Cumple. Ocupa con sentido el vacío que quedaba bajo el titular y no añade afirmaciones nuevas. |
| Formulario como el original | Comparé `desktop-form` y `mobile-form` con las dos referencias: tarjeta blanca de radio 16, *eyebrow* mono, legends sans 600, campos de 48 px con radio 8 y borde cálido, «Opcional» a la derecha, ayuda del teléfono, consentimiento, CTA en degradado a todo el ancho (en móvil centrado y en dos líneas, igual que el original) y nota final. El estado de éxito y el modal del kiosko usan la misma tarjeta. | Cumple. Coincide prácticamente uno a uno. |

## Bloqueantes

Ninguno.

## No bloqueantes (quedan registrados; no abren otra ronda)

1. **Hero mientras se desplaza (`desktop-hero-compact.png`).** Con 200 px de scroll, la barra sigue transparente y la base del símbolo roza el *eyebrow* «COCHABAMBA · ENERGÍA…», que pasa por debajo. Además, «Asesoramiento» y «Menú» quedan sobre la arena clara. Es un estado transitorio de la regla aprobada «transparente sobre el hero, sólida al pasarlo» (`design-system.md`, apartado de la barra). Ya existía antes de esta iteración: la marca no lo provoca. Si Andre lo prefiere, bastaría un cambio de una línea para que la barra pase a sólida en estado compacto. Es decisión suya; no es un defecto de esta petición.
2. **Matiz del raster.** En el zoom ×4 sobre noche, el wordmark y las juntas del panel muestran un filo claro muy fino. A tamaño real no se percibe. Sobre cal, el filete entre el sol y el módulo se ve color crema, como en el arte oficial. Lo aceptamos como borde del compositor; no se exigen las métricas de `brand-alpha` porque ese script no se ejecutó.
3. **Diferencias menores con la referencia.** La tarjeta mide ~641 px de ancho frente a ~662 en el original, por la rejilla de página. La sección que la rodea es de noche en lugar de cal, por la dirección cinematográfica ya aprobada. Ninguna de las dos afecta a la apariencia del formulario.
4. **Huecos de evidencia (son de captura, no del producto):**
   - `form-error.png` captó el estado «Enviando solicitud…» y no el resumen de errores. El error en línea sí se ve en `desktop-footer.png` («Necesitamos tu consentimiento…»). El estilo de `.error-summary` existe en el CSS, pero no aparece en ninguna captura; el E2E cubre la validación.
   - `presentation-kiosk-form.png` se corta a 900 px, así que el CTA del kiosko no se ve.
   - En `desktop-form` y `mobile-form` se superponen la barra fija y el enlace «Ir al contenido», y en móvil el foco queda en «Menú». Son artefactos de la captura por elemento; la referencia original muestra el mismo artefacto.
5. **Fuera de alcance.** En `mobile-menu.png`, la fila «Modo presentación» está alineada de otra manera (flecha a la izquierda, texto desplazado), por la regla `.cx-menu nav a > span:last-child`. No tiene que ver con esta petición y no bloquea nada.

## Cierre

La iteración resuelve los cuatro puntos del feedback y no toca el resto del sitio. No propongo nuevas rondas. El punto 1 queda a criterio de Andre.
