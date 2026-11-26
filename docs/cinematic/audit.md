# Auditoría y aislamiento — Cinematic Minimalism
Fecha: 11 noviembre 2026. Iteración alternativa; la versión original se conserva.

## Estado encontrado y preservación
El original estaba en master sin commits, con 217 archivos sin seguimiento. Se creó una instantánea local d14d174e447c240be06b8fb6940c7f6448eefd4d, incluyendo fuente, activos y evidencias de QA; sin env, credenciales, bases, dependencias ni builds. No se hizo push. Un manifiesto SHA-256 comprobó cero cambios de contenido en esos 217 archivos.

Worktree creado mediante Orca:
- /Users/andrecadima/orca/workspaces/K-antati-Solar/K-antati-Solar-Cinematic
- rama experiment/cinematic-redesign
- baseline d14d174
No se comparten node_modules, .next ni datos mutables.

## Entornos
- Original existente: http://127.0.0.1:3100 (producción local). Se conserva el puerto y su proceso.
- Experimental: http://127.0.0.1:3001 (puerto libre verificado).
- 3000 también estaba libre; no se mueve el original solo para igualar el ejemplo del brief.
- 3102 y 3103 tenían servidores QA anteriores: no se reutilizan para esta iteración.
- SQLite experimental: ./data/cinematic-dev.sqlite, inicialmente vacía.
- APP_ORIGIN: http://127.0.0.1:3001.
- Cookie experimental kantati_cinematic_session: distinta porque las cookies de un mismo host se comparten entre puertos.
- Hash/contraseña aleatorios nuevos para experimentar; no se copiaron secretos ni registros del original.

## Arquitectura reutilizable
Next.js 16.4.6 / React / TypeScript; CSS y tokens propios. Formulario LeadForm y API Zod con idempotencia. SQLite node:sqlite, sesiones opacas, scrypt, comprobación de origen, rate limit; /admin con búsqueda, estados, edición, notas, eliminación y CSV. Conservar contratos y rutas.

Reutilizar:
- src/components/lead-form.tsx y backend src/app/api, src/lib.
- src/components/admin.tsx y comportamiento CRM.
- src/components/solar-scene.tsx: casa, panel, estructuras, iluminación, geometría instanciada y texturas.
- Fuentes OFL locales, logo oficial y derivados.
- Estrategias de movimiento reducido, WebGL fallback y pósters.
- Modo presentación, adaptando capítulos a la nueva narrativa.

## Activos 3D reales
No hay .blend/.glb/.gltf en repo ni Descargas. La implementación previa es procedural Three.js/R3F, no un modelo de Blender. Blender 5.2.2 LTS está instalado en /Applications/Blender.app/Contents/MacOS/Blender y responde por CLI. Se preguntó dónde están los archivos externos; entretanto se reutiliza la geometría existente y no se atribuye falsamente a Blender. Puede prepararse exportación/importación si procede.

## Referencia y dirección
Northline Atelier se abrió y capturó realmente en Chrome; la herramienta web no pudo acceder, pero HTTP y navegador sí.
Rasgos observados: imagen/vídeo a pantalla completa, serif editorial en tercio inferior izquierdo, navegación mínima, filetes y microetiquetas, bloques de texto contenidos y alternancia visual/editorial. No copiar textos, marca, portfolios ni activos.

## Higgsfield
Claude comprobó el MCP conectado y ejecutó balance, modelos, preferencias y estimaciones de coste. Saldo: 0 créditos; no envió generaciones. Los dos activos requieren al menos 7 créditos. Se implementa la alternativa de renders 3D prevista por el director creativo; detalles y prompts en asset-plan.md.

## Restricciones
Solo residencial Cochabamba; sin historia/ahorros/precios/certificaciones/contactos inventados. Hero solicitado: «El futuro de tu hogar comienza con el sol.»
Seis secciones: hero, tecnología, instalación de seis etapas, servicios, nosotros, contacto. Formulario/CRM conservados. Presentación guiada en cinco capítulos. Contenido legible sin animación ni WebGL.
