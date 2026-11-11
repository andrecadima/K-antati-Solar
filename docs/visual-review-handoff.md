# Paquete para revisión visual real — ronda 1
Implementación en src/, con diseño de Claude en design-system.md y creative-direction.md.
Capturas en output/qa/:
- D01-hero.png y M01-hero.png, M02-menu.png.
- D-beneficios, D-tecnologia, D-modulo-posterior, D-soluciones, D-nosotros, D-contacto.
- D-etapa-1…8 y M-etapa-1, M-etapa-5, M-etapa-8.
- M-tecnologia, M-soluciones, M-contacto.
- contact-errors.png, contact-success.png.
- admin-login.png, admin-list-12.png, admin-detail.png, admin-delete.png, admin-mobile-list.png, admin-mobile-detail.png.
- presentacion-1920.png, presentacion-instalacion.png.
- fallback-no-webgl.png, reduced-motion.png, webkit-mobile-contact.png.
- lighthouse-mobile.json, lighthouse-desktop.json, render-info.json, admin-axe.json.

Datos del CRM mostrados en las capturas son 12 solicitudes sintéticas, guardadas en data/visual.sqlite; no se cargaron en la base de demostración. No contactar.

Acuerdos de implementación: wordmark oficial sin recomposición en cabecera; CSS con tokens; render instanciado (28–46 llamadas), cámara bajo demanda sin deriva continua, ocho estados de instalación y cámaras amortiguadas, sin todas las microanimaciones propuestas. Pósters de la misma escena. Móvil usa póster por defecto y botón para activar 3D tras medir rendimiento 58 con arranque inmediato. Tras ese cambio móvil 95 y TBT 0. En pantallas mayores se activa 3D al entrar en vista.

Verificación funcional: build/tipos, 5 tests unitarios y 4 E2E pasan (servidor de producción de pruebas aislado). Axe sin violaciones WCAG examinadas en las cuatro rutas públicas/login y CRM con 12 registros. Smoke WebKit móvil realizado, sin afirmar dispositivo físico.

Revisar especialmente: jerarquía del hero, lectura premium de la maqueta, encuadre y front/back de módulo, controles/anotaciones de instalación móvil después de corregir min-height, densidad CRM y legibilidad de presentación. Hay un posible artefacto de superficies coplanares en la calle de la maqueta; conviene priorizarlo en correcciones. LCP móvil 2,9s supera el presupuesto estricto 2,5s aunque score 95; no declararlo conforme. No se implementó auto-degradación por FPS medido y falta QA en hardware físico.

Tu propiedad para la revisión: crear docs/visual-review.md; no editar código ni archivos de Codex. Inspeccionar imágenes reales, devolver bloqueantes/importantes/pulido con archivos o regiones concretas y criterios de aceptación. Evitar aprobación general si faltan pruebas. Pedir capturas adicionales cuando una no permita comprobar algo.
