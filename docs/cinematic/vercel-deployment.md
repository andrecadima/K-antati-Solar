# Despliegue cancelado — uso local

## Estado vigente — 11 de noviembre de 2026

Andre canceló la publicación y pidió eliminar exclusivamente los recursos creados en esta sesión. No se publicó ningún despliegue ni se activó Pro.

- Eliminado el recurso Neon de Marketplace `kantati-solar-crm` (`store_52bZTkK9HJOr5KBx`), conectado solo a K’antati. La eliminación de recurso se ejecutó con la operación que elimina también la base del proveedor.
- Eliminado el proyecto Vercel `kantati-solar` (`prj_63h9RpBxDGpibQ5uRH14FnKMknlP`) con sus variables de producción.
- Desinstalada la nueva integración Neon `icfg_jTvdZy8HUvALviy31Ddq2WHi`, después de verificar que no tenía otros recursos.
- Retirados `.deploy/` y el enlace `.vercel/project.json` del worktree experimental. Se conservan `.env.local`, SQLite, registros, credenciales locales y código.
- `a330trainer` permanece con el mismo identificador, configuración y updatedAt observados antes de esta limpieza. No se ejecutó ninguna mutación sobre otros proyectos ni sobre la organización Neon existente.
- Demostración cinematográfica: http://localhost:3001. Original conservado: http://localhost:3100.

El resto del documento se conserva como historial técnico de la preparación cancelada; no constituye una tarea pendiente ni autorización para desplegar.

---

## Destino verificado
- Usuario conectado: andrecadima.
- Equipo: Andre the Entreprenuer (`team_XKZoqNisFT34DLFUZY9wOiby`).
- Proyecto nuevo e independiente: `kantati-solar` (`prj_63h9RpBxDGpibQ5uRH14FnKMknlP`). Creado mediante el conector Vercel; todavía sin despliegue publicado. La sesión CLI ya está autenticada y el enlace al proyecto fue verificado.
- Original local y sus registros no se modifican. La fuente a publicar es el worktree cinematográfico.

## Persistencia
SQLite se conserva para demostración local. Con DATABASE_URL, los endpoints usan PostgreSQL con pool pequeño y ciclo de vida compatible con Vercel Fluid Compute. Vercel sin DATABASE_URL falla de forma explícita; no almacena solicitudes en disco efímero.

Migración versionada: `migrations/postgres/001_initial.sql`; comando `DATABASE_URL=… npm run db:migrate` (inyectar el secreto mediante entorno privado, no publicarlo ni pegarlo en logs). Esquema: leads, notas, sesiones y límites. Autenticación y contrato del formulario conservados. Todas las consultas siguen parametrizadas. CSV obtiene las notas en una consulta, evitando una consulta remota por cada lead.

Proveedor previsto: Neon Free mediante Vercel Marketplace, plan `free_v3`, confirmado por API como gratuito y sin tarjeta. La organización Neon existente de Andre usa Launch y contiene proyectos A330: no se aprovisionó nada allí ni se consultaron sus datos.

## Verificación local ejecutada
- TypeScript/build correctos.
- Seis pruebas unitarias: validación, SQLite entre procesos, backup/restauración y rechazo de SQLite efímero cuando VERCEL está definido.
- Diez E2E completas sobre PostgreSQL real en un cluster local aislado: registro, idempotencia, sesión, gestión, notas, CSV, eliminación y recorridos públicos/3D.
- Lectura desde un proceso independiente confirmó un lead persistido en PostgreSQL y la migración 001_initial.
- Las mismas diez E2E pasaron con SQLite local.

## Secretos y fuente de despliegue
Credenciales administrativas nuevas para producción preparadas en `.deploy/` (700; archivos600), ignoradas por Git y Vercel. No se usan las credenciales del original ni se exponen a NEXT_PUBLIC_. Configurar ADMIN_PASSWORD_HASH como secreto y SESSION_COOKIE_NAME=kantati_production_session.

APP_ORIGIN debe ser el dominio final exacto. Los orígenes de despliegue proporcionados por Vercel también se validan de manera exacta para poder verificar un despliegue antes de asignarle dominio. NEXT_PUBLIC_SITE_URL se fija al dominio definitivo para sitemap/robots.

`.vercelignore` excluye datos, respaldos, secretos, pruebas, capturas, documentación y compilaciones locales. No se copian registros locales al nuevo servidor automáticamente.

## Pendiente antes de publicar
1. Aceptar los términos de Neon que solicita Vercel: `integration_terms_acceptance_required`. El login CLI ya fue autorizado.
2. Instalar/conectar Neon en Free, guardar DATABASE_URL sin imprimirla y aplicar la migración a la base nueva.
3. Configurar secretos, subir fuente, verificar el build y probar registro persistente y login remoto.
4. Confirmar dominio asignado y verificar HTTPS/CSV/acceso no autorizado. No declarar el despliegue completo solo porque la portada responda.

Preparación verificada: ADMIN_PASSWORD_HASH secreto y SESSION_COOKIE_NAME configurados en producción. Dry-run de despliegue: 126 archivos, 2.590.503 bytes; .env, datos, secretos y respaldos excluidos. Sitemap/robots usan el dominio de producción proporcionado por Vercel cuando no hay URL explícita.
