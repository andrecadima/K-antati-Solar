> Iteración experimental: ver [Primera luz](cinematic/implementation.md), [dirección creativa](cinematic/creative-direction.md) y [sistema de diseño](cinematic/design-system.md). El texto siguiente documenta el baseline preservado.

# Ejecución y despliegue
## Local / feria sin Internet
1. Instalar Node 24+ y ejecutar npm ci.
2. Copiar .env.example a .env.local; fijar APP_ORIGIN a la URL exacta del navegador.
3. Ejecutar npm run admin:setup (mínimo 14 caracteres) y reiniciar el servidor.
4. npm run dev abre http://127.0.0.1:3100. Para demostración estable: npm run build y npm start.
5. /presentacion y /presentacion?kiosco=1 permiten navegación guiada. Conectividad al servidor obligatoria al registrar. Todos los activos visuales y fuentes son locales.
6. En esta entrega se creó una contraseña local aleatoria cuyo valor está en data/admin-initial-password.txt (archivo ignorado, permiso 600); el hash está en .env.local. Reemplazarla con admin:setup al asumir la operación. No copiar ese archivo a un despliegue.

## Servidor persistente
Un proceso Next.js sobre Linux o equipo local con disco duradero. DATABASE_PATH debe apuntar a volumen privado persistente, nunca public/ ni disco efímero. Fijar APP_ORIGIN a URL HTTPS exacta. Reverse proxy HTTPS y un proceso gestionado (systemd u otro supervisor). Cookie Secure en producción: para prueba local de producción con Chrome, loopback seguro; en acceso LAN usar HTTPS.

No desplegar este SQLite sobre Vercel Functions, Workers ni contenedores sin volumen. No se publicaron dominios, ni se aprovisionaron servicios. Si se elige serverless, cambiar persistencia a un servicio duradero antes de capturar datos.

## Respaldo y restauración
npm run backup utiliza SQLite backup API (seguro con WAL). Copiar el archivo de backups/ a un destino privado separado del servidor. Restringir permisos y acceso; contiene datos personales. No versionar ni compartir por canales públicos.
Restauración: detener SOLO este servidor, conservar copia de seguridad del DB actual, retirar archivos -wal/-shm del DB detenido, copiar el respaldo al DATABASE_PATH, reiniciar y revisar conteos/acceso/CSV. Probar restauración en un directorio de prueba antes de operar la feria.

## Pendientes de operación
Confirmar responsable de datos, canal de privacidad y plazo de conservación; revisar aviso antes de capturar datos reales. Confirmar dominio, entorno, equipo de feria y alcance de red LAN. No se inventan contactos legales ni comerciales. Mantener dependencias actualizadas y guardar lockfile. Evaluar el rendimiento en el equipo y pantalla reales de feria.
