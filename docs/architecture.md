> Iteración experimental: ver [Primera luz](cinematic/implementation.md), [dirección creativa](cinematic/creative-direction.md) y [sistema de diseño](cinematic/design-system.md). El texto siguiente documenta el baseline preservado.

# Arquitectura propuesta

Codex es responsable técnico. Decisión inicial: Next.js + React + TypeScript, CSS con tokens del diseño de Claude y Tailwind si aporta claridad; Zod para validar. Un servidor Node con SQLite en volumen persistente es suficiente para 100 contactos y demostración local sin internet. No desplegar SQLite sobre filesystem efímero. No se aprovisionan servicios pagados.

Rutas previstas: /, /privacidad, /admin, endpoints servidor para leads, sesión, gestión y CSV. Sesiones opacas aleatorias almacenadas con hash y caducidad, cookie HttpOnly/SameSite y Secure en HTTPS. Contraseña administrador con hash seguro y secretos de entorno. Validación de origen en mutaciones, límites de intentos, consultas parametrizadas, límites de entrada y protección de CSV frente a fórmulas.

3D: Three.js mediante React Three Fiber, importación diferida y escena procedural con geometría reducida; sin Blender instalado en PATH. Casa residencial de dos plantas como máximo y cuatro módulos ilustrativos. Renderizado controlado, degradación por dispositivo, errores WebGL y movimiento reducido. El formulario y contenido funcionan sin canvas.

Activos esenciales locales y fuentes autoalojadas para feria. Servidor local con SQLite permite registro sin internet si el navegador accede al equipo servidor. No se promete sincronización offline ni envío de formularios sin servidor.

Validación prevista: tipos, build, pruebas de validación y seguridad/persistencia, Playwright para flujos reales y capturas. Revisar documentación primaria actual antes de fijar integraciones. Diseño y tecnologías aún sujetos a acuerdo de factibilidad con Claude.

El hero se precarga mediante Link HTTP antes del documento, con variantes por tamaño. Se conservan hojas de estilo cacheables. Fraunces se prepara con los valores ópticos y pesos que usa la interfaz.
