import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthShell from "../components/AuthShell";
import { useAuth } from "../contexts/AuthContext";
import api from "../services/api";

type DocumentoAlta = { tipo: string; version: string; hash: string };

type Modo = "login" | "register" | "forgot";

function mensajeError(err: unknown, fallback: string) {
  const anyErr = err as { response?: { data?: { message?: string } } };
  return anyErr?.response?.data?.message || fallback;
}

export default function Login() {
  const [modo, setModo] = useState<Modo>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [nombre, setNombre] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);
  const [aceptaTerminos, setAceptaTerminos] = useState(false);
  const [aceptaPrivacidad, setAceptaPrivacidad] = useState(false);
  const [aceptaCuenta, setAceptaCuenta] = useState(false);
  const [aceptaEdad, setAceptaEdad] = useState(false);
  const [documentos, setDocumentos] = useState<DocumentoAlta[]>([]);
  const [activada, setActivada] = useState(false);
  const [legalError, setLegalError] = useState("");
  const { login, register, forgotPassword } = useAuth();
  const navigate = useNavigate();
  const titulo =
    modo === "register"
      ? "Crea tu cuenta"
      : modo === "forgot"
        ? "Recupera tu contraseña"
        : "Inicia sesión";
  const subtitulo =
    modo === "register"
      ? "Completa tus datos para usar Pulse-On"
      : modo === "forgot"
        ? "Te enviaremos un enlace a tu correo"
        : "Entra con el correo de tu cuenta";
  const tituloPagina =
    modo === "register"
      ? "Crear cuenta"
      : modo === "forgot"
        ? "Recuperar contraseña"
        : "Iniciar sesión";

  useEffect(() => {
    if (modo !== "register") return;
    let vivo = true;
    setLegalError("");
    api
      .get<{ activada?: boolean; documentos?: DocumentoAlta[] }>("/legal/documentos")
      .then(({ data }) => {
        if (!vivo) return;
        const lista = Array.isArray(data.documentos) ? data.documentos : [];
        setDocumentos(lista);
        setActivada(data.activada === true || lista.length === 2);
      })
      .catch(() => {
        if (!vivo) return;
        setDocumentos([]);
        setActivada(true);
        setLegalError("No pudimos consultar los documentos legales.");
      });
    return () => {
      vivo = false;
    };
  }, [modo]);

  const cambiarModo = (siguiente: Modo) => {
    setModo(siguiente);
    setError("");
    setInfo("");
    setConfirmPassword("");
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setInfo("");
    if (modo === "register") {
      if (password.length < 6) {
        setError("La contraseña debe tener al menos 6 caracteres");
        return;
      }
      if (password !== confirmPassword) {
        setError("Las contraseñas no coinciden");
        return;
      }
      const publicados = documentos.some((item) => item.tipo === "TERMINOS") &&
        documentos.some((item) => item.tipo === "PRIVACIDAD");
      if (legalError || (activada && !publicados)) {
        setError(legalError || "Los documentos legales no están disponibles.");
        return;
      }
      if (publicados && !(aceptaTerminos && aceptaPrivacidad && aceptaCuenta && aceptaEdad)) {
        setError("Debes aceptar los términos, la privacidad, el tratamiento de la cuenta y declarar que tienes 18 años o más.");
        return;
      }
    }
    setLoading(true);
    try {
      if (modo === "login") {
        const authUser = await login(email.trim(), password);
        navigate(authUser.isAdmin ? "/" : "/mi-cuenta");
        return;
      }
      if (modo === "register") {
        const terminos = documentos.find((item) => item.tipo === "TERMINOS");
        const privacidad = documentos.find((item) => item.tipo === "PRIVACIDAD");
        const aceptaciones =
          terminos && privacidad
            ? [
                { tipo: "TERMINOS", version: terminos.version, hash: terminos.hash, idioma: "es" },
                { tipo: "PRIVACIDAD_LECTURA", version: privacidad.version, hash: privacidad.hash, idioma: "es" },
                { tipo: "TRATAMIENTO_CUENTA", version: privacidad.version, hash: privacidad.hash, idioma: "es" },
                { tipo: "MAYORIA_EDAD", version: privacidad.version, hash: privacidad.hash, idioma: "es" },
              ]
            : undefined;
        await register(email.trim(), password, nombre, aceptaciones);
        setInfo(
          "Cuenta creada. Revisa tu correo (bienvenida) e inicia sesión."
        );
        setModo("login");
        setPassword("");
        setConfirmPassword("");
        return;
      }
      const msg = await forgotPassword(email.trim());
      setInfo(msg);
    } catch (err) {
      setError(
        mensajeError(
          err,
          modo === "login"
            ? "Email o contraseña incorrectos"
            : modo === "register"
              ? "No se pudo crear la cuenta"
              : "No se pudo solicitar la recuperación"
        )
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell tituloPagina={tituloPagina} titulo={titulo} subtitulo={subtitulo}>
        <form onSubmit={handleSubmit} className="space-y-5">
          {modo === "register" && (
            <div>
              <label
                htmlFor="nombre"
                className="mb-1.5 block text-sm font-medium text-ink"
              >
                Nombre
              </label>
              <input
                id="nombre"
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                className="input-field"
                placeholder="Tu nombre"
              />
            </div>
          )}

          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-sm font-medium text-ink"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-field"
              placeholder="tu@email.com"
              required
              autoComplete="email"
            />
          </div>

          {modo !== "forgot" && (
            <div>
              <label
                htmlFor="password"
                className="mb-1.5 block text-sm font-medium text-ink"
              >
                Contraseña
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field"
                placeholder={
                  modo === "register"
                    ? "Mínimo 6 caracteres"
                    : "Tu contraseña"
                }
                required
                minLength={6}
                autoComplete={
                  modo === "register" ? "new-password" : "current-password"
                }
              />
            </div>
          )}

          {modo === "register" && documentos.length === 2 && (
            <div className="space-y-3 text-sm text-ink">
              <label className="flex min-h-12 items-start gap-3">
                <input className="mt-1" type="checkbox" checked={aceptaTerminos} onChange={(e) => setAceptaTerminos(e.target.checked)} />
                <span>
                  Acepto los <Link to="/terminos" className="link-accent">términos y condiciones</Link>
                </span>
              </label>
              <label className="flex min-h-12 items-start gap-3">
                <input className="mt-1" type="checkbox" checked={aceptaPrivacidad} onChange={(e) => setAceptaPrivacidad(e.target.checked)} />
                <span>
                  He leído la <Link to="/privacidad" className="link-accent">política de privacidad</Link>
                </span>
              </label>
              <label className="flex min-h-12 items-start gap-3">
                <input className="mt-1" type="checkbox" checked={aceptaCuenta} onChange={(e) => setAceptaCuenta(e.target.checked)} />
                <span>Autorizo el tratamiento de los datos esenciales de la cuenta</span>
              </label>
              <label className="flex min-h-12 items-start gap-3">
                <input className="mt-1" type="checkbox" checked={aceptaEdad} onChange={(e) => setAceptaEdad(e.target.checked)} />
                <span>Declaro que tengo 18 años o más</span>
              </label>
            </div>
          )}

          {modo === "register" && (
            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-1.5 block text-sm font-medium text-ink"
              >
                Confirmar contraseña
              </label>
              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="input-field"
                placeholder="Repite la contraseña"
                required
                minLength={6}
                autoComplete="new-password"
              />
            </div>
          )}

          {error && (
            <div className="alert-error">{error}</div>
          )}

          {info && <div className="alert-success">{info}</div>}

          <button
            type="submit"
            className="btn-primary w-full"
            disabled={loading}
          >
            {loading
              ? "Espera…"
              : modo === "login"
                ? "Iniciar sesión"
                : modo === "register"
                  ? "Crear cuenta"
                  : "Enviar enlace"}
          </button>
        </form>

        <div className="mt-6 space-y-3 text-sm text-muted">
          {modo === "login" && (
            <>
              <button
                type="button"
                className="link-accent"
                onClick={() => cambiarModo("forgot")}
              >
                ¿Olvidaste tu contraseña?
              </button>
              <p>
                ¿No tienes cuenta?{" "}
                <button
                  type="button"
                  className="link-accent"
                  onClick={() => cambiarModo("register")}
                >
                  Crear cuenta
                </button>
              </p>
            </>
          )}
          {modo === "register" && (
            <p>
              ¿Ya tienes cuenta?{" "}
              <button
                type="button"
                className="link-accent"
                onClick={() => cambiarModo("login")}
              >
                Iniciar sesión
              </button>
            </p>
          )}
          {modo === "forgot" && (
            <p>
              <button
                type="button"
                className="link-accent"
                onClick={() => cambiarModo("login")}
              >
                Volver al inicio de sesión
              </button>
              {" · "}
              <Link to="/reset-password" className="link-accent">
                Ya tengo el enlace
              </Link>
            </p>
          )}
          <p className="pt-2">
            <Link to="/privacidad" className="link-accent">
              Privacidad
            </Link>
            {" · "}
            <Link to="/terminos" className="link-accent">
              Términos
            </Link>
            {" · "}
            <Link to="/soporte" className="link-accent">
              Soporte
            </Link>
          </p>
        </div>
    </AuthShell>
  );
}
