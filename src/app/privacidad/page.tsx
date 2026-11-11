import { Header, Footer } from "@/components/shared";
export const metadata = { title: "Privacidad | K’antati Solar" };
export default function Page() {
  return (
    <>
      <Header />
      <main id="contenido" className="section privacy">
        <p className="eyebrow">TU INFORMACIÓN</p>
        <h1>Política de privacidad</h1>
        <p>
          Al enviar el formulario, autorizas a K’antati Solar a utilizar tus
          datos para responder a tu solicitud de asesoramiento solar residencial
          en Cochabamba.
        </p>
        <h2>Qué datos recibimos</h2>
        <p>
          Nombre, teléfono, zona o barrio y consentimiento. Si los proporcionas,
          también correo, factura de luz aproximada, canal preferido y
          comentarios. Registramos la fecha de solicitud y tu autorización.
        </p>
        <h2>Para qué los usamos</h2>
        <p>
          Para contactarte, comprender tu interés y coordinar una evaluación. No
          uses el formulario para enviar documentos de identidad, contraseñas ni
          información financiera sensible.
        </p>
        <h2>Quién puede acceder</h2>
        <p>
          El acceso a las solicitudes está restringido al equipo administrador.
          Los registros se guardan en la base de datos del servidor; no se
          almacenan como CRM en tu navegador.
        </p>
        <h2>Corrección y eliminación</h2>
        <p>
          Puedes pedir al representante que te atiende que corrija o elimine tu
          solicitud, o solicitarlo cuando el equipo se comunique contigo. No
          publicamos un correo de privacidad hasta contar con un canal oficial
          verificado.
        </p>
        <h2>Almacenamiento y revisión</h2>
        <p>
          El equipo debe revisar periódicamente las solicitudes y eliminar las
          que ya no necesite para el seguimiento. Antes de abrir la captura al
          público, se deben confirmar el responsable, el canal oficial y el
          plazo de conservación.
        </p>
        <h2>Preferencias del sitio</h2>
        <p>
          La preferencia de movimiento reducido puede guardarse localmente. El
          acceso del administrador utiliza una cookie de sesión. No se han
          incorporado herramientas publicitarias ni de analítica de terceros.
        </p>
        <small>
          Versión inicial para demostración · noviembre de 2026. Responsable
          legal, canal de atención y plazo de conservación pendientes de
          confirmación.
        </small>
      </main>
      <Footer />
    </>
  );
}
