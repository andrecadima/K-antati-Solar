# Implementación experimental — Primera luz

## Comparación y aislamiento

- Original: http://127.0.0.1:3100, rama master, baseline `d14d174e447c240be06b8fb6940c7f6448eefd4d`.
- Experimental: http://127.0.0.1:3001, rama `experiment/cinematic-redesign`.
- Worktree: `/Users/andrecadima/orca/workspaces/K-antati-Solar/K-antati-Solar-Cinematic`.
- Dependencias y compilaciones locales independientes. `.next` es desarrollo; `.next-test` es producción de QA (`KANTATI_TEST=1`).
- SQLite de desarrollo: `data/cinematic-dev.sqlite`. Pruebas: nuevas bases `data/test-*.sqlite`. Medición sin clientes: `data/cinematic-perf.sqlite`.
- Cookie de desarrollo `kantati_cinematic_session`; QA `kantati_cinematic_test`. No comparten sesión con el original, aunque las cookies no distinguen puertos.
- No se copian registros ni secretos del original. No se publicó ni desplegó esta iteración.

## Ejecución

Desde el worktree experimental: Node 24+, `npm ci`, `npm run dev` (3001).
La configuración local ya está en `.env.local`, ignorada por Git. La contraseña aleatoria de esta instalación está en `data/cinematic-admin-password.txt` (600); no versionarla. Para reemplazarla, `npm run admin:setup` y reiniciar este servidor.

Para demostración estable, detener solo el dev experimental y ejecutar `npm run build` y `npm start`. No compilar sobre `.next` mientras dev lo está usando. Para QA concurrente: `KANTATI_TEST=1 npm run build`, luego `KANTATI_TEST=1 APP_ORIGIN=http://127.0.0.1:3005 DATABASE_PATH=./data/cinematic-perf.sqlite npm exec next start -- --hostname 127.0.0.1 --port 3005` (confirmar puerto libre).

`npm test`: validación y persistencia/restauración SQLite entre procesos.
`npm run test:e2e`: build independiente y navegador en 3104 con base y credenciales sintéticas. No reutiliza servidores existentes.

## Arquitectura y reutilización

`app/page.tsx` renderiza `CinematicHome` como composición de servidor. Menú, módulo, instalación y formulario son islas cliente. CSS `cinematic.css` y prefijo `cx` mantienen el CRM fuera del rediseño. Se reutilizan las tres familias tipográficas OFL locales y la marca oficial. Fraunces editorial incluye el rango variable 300–560 y usa peso 360.

`LeadForm`, API, validación Zod, SQLite, sesiones, CRUD y CSV conservan sus contratos. Único cambio de backend: nombre de cookie configurable para aislamiento entre puertos. No se agregan servicios ni dependencias.

`InstallationStory` usa scroll nativo y un RAF por evento: etapa derivada del artículo en el 55 % del viewport en escritorio, debajo de la escena fija en móvil; progreso local mutable sin render de React por píxel. La cámara amortigua con λ 3,2 y las geometrías se derivan del progreso (reversibles). Seis estados: casa, techo, estructura, módulos, conexiones y puesta en marcha. Sin scroll hijacking ni GSAP: los eventos, CSS y R3F ya cubren la interacción.

Se reutiliza la geometría procedural Three/R3F del proyecto. No había archivos Blender/GLB que reutilizar. Blender 5.2.2 LTS está disponible por CLI; no se atribuyen estos modelos a Blender. Se conservaron casa, módulo, materiales, anclajes y rieles; se cambiaron cámaras, luz, niebla, silueta lejana y animación. Se retiraron dos vecinos que obstruían el plano de conexiones.

Un solo canvas activo por bus de visibilidad. Desde el ajuste solicitado por Andre, 3D está activado por defecto en escritorio, móvil y presentación. La escena se monta cuando entra en vista; el ahorro de datos solo evita precargas, no desactiva 3D. El visitante puede elegir la versión estática. Render a demanda, cámara en corte con movimiento reducido, captura estática ante fallo de contexto. Textos y pósters de las seis etapas permanecen en el HTML sin JS. El formulario no depende del canvas.

## Presentación

`/presentacion` conserva registro en modal y `?kiosco=1` (reinicio por inactividad). Cinco capítulos: introducción, tecnología (frontal/posterior), instalación (seis pasos), servicios y contacto. Flechas/PageUp/PageDown/Espacio, Inicio/Fin, 1–5, F y Esc. Deslizamiento táctil; controles visibles con foco y siempre con movimiento reducido.

## Activos

`scripts/cinematic-posters.mjs` captura únicamente el servidor experimental 3001. Genera pósters y renders provisionales en `public/cinematic/`; métricas en `output/cinematic/render-metrics.json`. `cinematicAssets` centraliza hero/editorial y leyenda para sustituir A1/A2 sin rehacer layouts.

Higgsfield conectado y consultado realmente por Claude: saldo cero; no se enviaron generaciones. A1/A2 requieren al menos 7 créditos, según estimación de la herramienta. Prompts, tamaños y protocolo en `asset-plan.md`. Los renders actuales están identificados como «Representación ilustrativa». La aceptación de imágenes Higgsfield permanece pendiente de saldo; no se sustituyó por otro proveedor.

## Dirección y handoffs reales

La dirección pertenece a Claude Code `claude-opus-5-5`, esfuerzo xhigh, mediante Orca. Dispatch de diseño `ctx_3f2bdc145282`, tarea `task_977bbbfbf5c0`, run `run_d3e9b329ae1d`; entrega comprobada antes del frontend: `creative-direction.md`, `design-system.md`, `asset-plan.md`.

Codex adoptó «Primera luz», composición editorial, tokens `--cx-*`, cámaras y textos. Ajustes de ingeniería: no GSAP, cámara de hero móvil más abierta y sin desplazamiento óptico, dos vecinos retirados para visibilidad. Sin precios, ahorros exactos, obras, certificaciones, contacto o experiencia inventados.

## Revisión visual cerrada
Claude revisó 23 capturas: `visual-review.md`, dispatch `ctx_0d3bcd435d2e`, tarea `task_998604d0d8bd`. C1 corregido por Codex y probado con ocho E2E; detalle en `verification.md`. S1/S2 aplicadas; restantes sugerencias no bloqueantes preservadas para feedback. No se reemplazó la revisión condicional por una aceptación nueva inventada.
