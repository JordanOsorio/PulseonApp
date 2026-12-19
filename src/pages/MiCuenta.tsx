import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useTheme } from "../contexts/ThemeContext";
import { usePageTitle } from "../hooks/usePageTitle";
import api from "../services/api";

type Perfil = {
  idUsuario: string;
  email: string;
  nombre?: string;
  telefono?: string;
  telefonoVerificado?: boolean;
  createdAt?: string;
  rol?: string;
};

export default function MiCuenta() {
  const { user, logout, deleteAccount, isAdmin } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [perfil, setPerfil] = useState<Perfil | null>(null);
  const [password, setPassword] = useState("");
  const [confirmText, setConfirmText] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  usePageTitle("Mi cuenta");

  useEffect(() => {
    if (isAdmin) {
      navigate("/", { replace: true });
      return;
    }
    api
      .get<Perfil>("/auth/perfil")
      .then((r) => setPerfil(r.data))
      .catch(() => setPerfil(null));
  }, [isAdmin, navigate]);

  const handleDelete = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (confirmText.trim().toUpperCase() !== "ELIMINAR") {
      setError("Escribe ELIMINAR para confirmar");
      return;
    }
    if (!password) {
      setError("Ingresa tu contraseña");
      return;
    }
    setLoading(true);
    try {
      await deleteAccount(password);
      navigate("/login");
    } catch (err: any) {
      setError(
        err?.response?.data?.message || "No se pudo eliminar la cuenta"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <header className="mx-auto flex max-w-xl flex-col gap-3 px-4 py-6 sm:flex-row sm:items-center sm:justify-between">
        <Link to="/mi-cuenta" className="brand-lockup">
          <img src="/pulseon/logo.png" alt="" width={36} height={36} />
          <span>Pulse-On</span>
        </Link>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" className="btn-secondary" onClick={toggleTheme}>
            {theme === "dark" ? "Modo claro" : "Modo oscuro"}
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={async () => {
              await logout();
              navigate("/login");
            }}
          >
            Cerrar sesión
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-xl space-y-6 px-4 pb-16">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Datos básicos</h1>
          <p className="mt-2 text-muted">
            Aquí puedes ver tu información y eliminar tu cuenta.
          </p>
        </div>

        <section className="panel-card space-y-3 p-6">
          <div>
            <p className="text-sm text-muted">Nombre</p>
            <p className="font-medium text-ink">
              {perfil?.nombre || user?.nombre || "—"}
            </p>
          </div>
          <div>
            <p className="text-sm text-muted">Email</p>
            <p className="font-medium text-ink">
              {perfil?.email || user?.email || "—"}
            </p>
          </div>
          <div>
            <p className="text-sm text-muted">Teléfono</p>
            <p className="font-medium text-ink">{perfil?.telefono || "—"}</p>
          </div>
          <div>
            <p className="text-sm text-muted">Tipo de perfil</p>
            <p className="font-medium text-ink">Usuario</p>
          </div>
        </section>

        <section className="panel-card space-y-4 border-red-400/40 p-6">
          <h2 className="text-lg font-semibold text-red-600 dark:text-red-300">
            Eliminar cuenta
          </h2>
          <p className="text-sm text-muted">
            Esta acción es permanente. Escribe <strong>ELIMINAR</strong> y tu
            contraseña para confirmar.
          </p>
          <form onSubmit={handleDelete} className="space-y-4">
            <input
              className="input-field"
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value)}
              placeholder="ELIMINAR"
              required
            />
            <input
              type="password"
              className="input-field"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Tu contraseña"
              required
              autoComplete="current-password"
            />
            {error && <div className="alert-error">{error}</div>}
            <button type="submit" disabled={loading} className="btn-danger w-full">
              {loading ? "Eliminando…" : "Eliminar mi cuenta"}
            </button>
          </form>
        </section>

        <p className="text-center text-sm text-muted">
          <Link to="/privacidad" className="link-accent">
            Privacidad
          </Link>
          {" · "}
          <Link to="/terminos" className="link-accent">
            Términos
          </Link>
        </p>
      </main>
    </div>
  );
}
