import type { FormEvent } from "react";
import { useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import AuthShell from "../components/AuthShell";
import { useAuth } from "../contexts/AuthContext";

function mensajeError(err: unknown, fallback: string) {
  const anyErr = err as { response?: { data?: { message?: string } } };
  return anyErr?.response?.data?.message || fallback;
}

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const tokenFromUrl = useMemo(
    () => searchParams.get("token") || "",
    [searchParams]
  );
  const [token, setToken] = useState(tokenFromUrl);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);
  const { resetPassword } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setInfo("");
    if (password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres");
      return;
    }
    if (password !== confirm) {
      setError("Las contraseñas no coinciden");
      return;
    }
    if (!token.trim()) {
      setError("Falta el token de recuperación");
      return;
    }
    setLoading(true);
    try {
      const msg = await resetPassword(token.trim(), password);
      setInfo(msg);
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setError(mensajeError(err, "No se pudo restablecer la contraseña"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      tituloPagina="Restablecer contraseña"
      titulo="Nueva contraseña"
      subtitulo="Elige una contraseña nueva para Pulse-On"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {!tokenFromUrl && (
          <div>
            <label
              htmlFor="token"
              className="mb-1.5 block text-sm font-medium text-ink"
            >
              Token
            </label>
            <input
              id="token"
              type="text"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              className="input-field"
              placeholder="Pega el token del correo"
              required
            />
          </div>
        )}

        <div>
          <label
            htmlFor="password"
            className="mb-1.5 block text-sm font-medium text-ink"
          >
            Nueva contraseña
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input-field"
            minLength={6}
            required
            autoComplete="new-password"
          />
        </div>

        <div>
          <label
            htmlFor="confirm"
            className="mb-1.5 block text-sm font-medium text-ink"
          >
            Confirmar
          </label>
          <input
            id="confirm"
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            className="input-field"
            minLength={6}
            required
            autoComplete="new-password"
          />
        </div>

        {error && <div className="alert-error">{error}</div>}
        {info && <div className="alert-success">{info}</div>}

        <button type="submit" className="btn-primary w-full" disabled={loading}>
          {loading ? "Guardando…" : "Guardar contraseña"}
        </button>
      </form>

      <p className="mt-6 text-sm">
        <Link to="/login" className="link-accent">
          Volver al inicio de sesión
        </Link>
      </p>
    </AuthShell>
  );
}
