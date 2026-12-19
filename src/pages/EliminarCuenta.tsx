import { Link } from "react-router-dom";
import LegalLayout from "../components/LegalLayout";
import { useAuth } from "../contexts/AuthContext";

export default function EliminarCuenta() {
  const { isAuthenticated, isAdmin } = useAuth();
  const destino = !isAuthenticated ? "/login" : isAdmin ? "/cuenta" : "/mi-cuenta";
  const accion = !isAuthenticated ? "Iniciar sesión" : "Ir a eliminar cuenta";

  return (
    <LegalLayout tituloPagina="Eliminar cuenta | Pulse-On">
      <article>
        <h1 className="legal-title">Eliminar cuenta</h1>
        <div className="legal-body">
          <p>La eliminación es permanente. No hay un plazo para recuperar la cuenta.</p>
          <ol>
            <li>Inicia sesión con el correo de la cuenta.</li>
            <li>Abre el apartado Eliminar cuenta.</li>
            <li>Escribe ELIMINAR y tu contraseña.</li>
          </ol>
          <p>
            En la app, el mismo paso está en Ajustes. Si el celular está sin
            conexión, los datos de ese teléfono se borran solo cuando el
            servidor confirma la eliminación.
          </p>
          <p>
            <Link to={destino} className="legal-action">
              {accion}
            </Link>
          </p>
        </div>
      </article>
    </LegalLayout>
  );
}
