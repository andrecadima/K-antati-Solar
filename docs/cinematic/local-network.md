# Demostración en red local

Desde el worktree cinematográfico, ejecutar `npm run dev:lan`.

El comando detecta las IPv4 privadas actuales, muestra los enlaces con puerto 3001 y escucha en `0.0.0.0`. Solo declara esas direcciones para la validación de origen de la API y los recursos de desarrollo de Next.js. También conserva localhost y 127.0.0.1. `npm run dev` sigue limitado al equipo local.

Conectar los dispositivos a la misma red. Mantener el Mac encendido y el servidor abierto. Si cambia la IP al cambiar de Wi-Fi, reiniciar el comando y usar el nuevo enlace. Una red de invitados con aislamiento entre clientes puede impedir el acceso aunque compartan Wi-Fi. No se configura reenvío de puertos ni publicación en Internet.

La base SQLite y la contraseña local del CRM no cambian. El acceso LAN usa HTTP: usar una red de confianza. La generación de identificadores del formulario y del visor 3D tiene alternativa con getRandomValues para navegadores que deshabilitan randomUUID fuera de HTTPS/localhost.

Verificación del 12 de noviembre de 2026: servidor en todas las interfaces, portada por IPv4 privada, registro público desde navegador en contexto HTTP inseguro (201), confirmación visual, lectura persistente y autenticación CRM (200), origen externo rechazado (403), acceso localhost y 127.0.0.1 conservado. Registro sintético de prueba eliminado sin tocar clientes existentes. TypeScript y nueve pruebas unitarias correctos. No se ha verificado desde un dispositivo físico externo.
