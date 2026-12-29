import { Link } from "react-router-dom";
import LegalLayout from "../components/LegalLayout";

const CORREO = "contacto@fracto.cl";
const ASUNTO = encodeURIComponent("Soporte Pulse-On");

export default function Soporte() {
  return (
    <LegalLayout tituloPagina="Soporte | Pulse-On">
      <article>
        <h1 className="legal-title">Soporte</h1>
        <div className="legal-body">
          <p>
            Si algo no funciona o tienes una sugerencia, escríbenos a{" "}
            <a href={`mailto:${CORREO}?subject=${ASUNTO}`}>{CORREO}</a>.
            Cuéntanos qué estabas haciendo, qué viste en la pantalla y qué
            celular usas. Una captura ayuda. No nos envíes tu contraseña.
          </p>
          <p>
            <a
              href={`mailto:${CORREO}?subject=${ASUNTO}`}
              className="legal-action"
            >
              Escribir a soporte
            </a>
          </p>

          <h2>No me llega el código al correo</h2>
          <p>
            Revisa la carpeta de spam y que el correo esté bien escrito. El
            código vence en 10 minutos. Si ya pasó ese tiempo, pide otro desde
            la misma pantalla.
          </p>

          <h2>Olvidé mi contraseña</h2>
          <p>
            En la pantalla de inicio de sesión de la app, toca «¿Olvidaste tu
            contraseña?». Te enviamos un código al correo de la cuenta para que
            elijas una nueva.
          </p>

          <h2>No veo mis pasos ni mi actividad</h2>
          <p>
            Pulse-On los lee de Salud en iPhone y de Health Connect en Android,
            solo si le das permiso. En la app, abre tu perfil y entra a «Salud y
            datos corporales» para conectarlo. Si ya rechazaste el permiso,
            actívalo desde Salud o Health Connect.
          </p>

          <h2>Cambié de celular y no están mis rutinas</h2>
          <p>
            Las rutinas, el historial y las comidas se guardan solo en el
            celular. Si reinstalas la app o cambias de equipo, no se pueden
            recuperar. Tu cuenta sigue funcionando con el mismo correo.
          </p>

          <h2>Quiero eliminar mi cuenta</h2>
          <p>
            En la app, abre tu perfil, entra a «Ajustes generales» y toca
            «Eliminar cuenta». También puedes hacerlo desde la página{" "}
            <Link to="/eliminar-cuenta">Eliminar cuenta</Link>. La eliminación
            es permanente.
          </p>

          <h2>Quién responde</h2>
          <p>
            Pulse-On es un servicio de Fracto SpA, RUT 78.217.501-7, Eulogia
            Sánchez 065, Providencia, Santiago, Chile.
          </p>
        </div>
      </article>
    </LegalLayout>
  );
}
