# CRM del MVP
SQLite mediante node:sqlite (Node 24+), WAL, busy timeout y claves foráneas. Registros, notas internas, sesiones con hash y límite de solicitudes en tablas independientes. Ninguna métrica ficticia o semilla en la base de demostración.

Public POST /api/leads valida con Zod, requiere origen coincidente y clave de idempotencia, registra consentimiento y hora. Honeypot y límite global de captura 120/min. Idempotencia UNIQUE en SQLite evita duplicados incluso con reintentos. Conserva contenido ante errores.

Administración con contraseña scrypt (sal aleatoria), token opaco de 256 bits, hash SHA-256 en DB, expiración 8h, cookie HttpOnly y SameSite=Strict; Secure en producción. Sin credenciales codificadas en fuentes. Límite de 10 intentos/15min. Mismo control de sesión en lectura, escritura y CSV. Toda mutación verifica origen.

Estados: Nuevo, Contactado, Interesado, No interesado. Búsqueda por nombre/teléfono/correo; filtro por estado; edición, notas y eliminación con diálogo. CSV exporta el filtro actual, UTF-8 BOM y separador ; con escape y neutralización de fórmulas. Los datos se consultan sin cache.

La eliminación borra el registro y sus notas; los respaldos históricos requieren control de retención separado. Un único administrador para el MVP. No existe recuperación de contraseña por correo ni sincronización distribuida. Administrador se configura localmente mediante npm run admin:setup.
