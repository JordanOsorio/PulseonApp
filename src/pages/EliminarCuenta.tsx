import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function EliminarCuenta() {
  const { isAuthenticated, isAdmin } = useAuth();
  const destino = !isAuthenticated ? "/login" : isAdmin ? "/cuenta" : "/mi-cuenta";
  const accion = !isAuthenticated ? "Iniciar sesión" : "Ir a eliminar cuenta";

  return (
    <div className="min-h-screen bg-canvas px-4 py-10 text-ink">
      <main className="mx-auto max-w-xl space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Pulseon
          </p>
          <h1 className="font-display text-3xl font-bold tracking-tight">
            Eliminar cuenta
          </h1>
        </div>
        <section className="panel-card space-y-3 p-6 text-sm">
          <p>
            La eliminación es permanente. No hay un plazo para recuperar la
            cuenta.
          </p>
          <ol className="list-decimal space-y-2 pl-5">
            <li>Inicia sesión con el correo de la cuenta.</li>
            <li>Abre el apartado Eliminar cuenta.</li>
            <li>Escribe ELIMINAR y tu contraseña.</li>
          </ol>
          <p>
            En la app, el mismo paso está en Ajustes. Si el celular está sin
            conexión, los datos de ese teléfono se borran solo cuando el
            servidor confirma la eliminación.
          </p>
          <Link to={destino} className="btn-primary inline-flex px-4 py-2">
            {accion}
          </Link>
        </section>
        <p className="text-center text-xs text-muted">
          <Link to="/privacidad" className="text-brand hover:underline">
            Privacidad
          </Link>
          {" · "}
          <Link to="/terminos" className="text-brand hover:underline">
            Términos
          </Link>
        </p>
      </main>
    </div>
  );
}
