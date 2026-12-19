import { useEffect, type ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTheme } from "../contexts/ThemeContext";
import "../legal/legal.css";

type Props = {
  tituloPagina: string;
  children: ReactNode;
};

export default function LegalLayout({ tituloPagina, children }: Props) {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  useEffect(() => {
    document.documentElement.classList.add("legal-public");
    document.title = tituloPagina;
    return () => {
      document.documentElement.classList.remove("legal-public");
      document.title = "Pulse-On";
    };
  }, [tituloPagina]);

  const volver = () => {
    if (window.history.length > 1) {
      navigate(-1);
      return;
    }
    navigate("/terminos");
  };

  return (
    <div className="legal-shell">
      <header className="legal-header">
        <Link to="/terminos" className="legal-brand">
          <img
            src="/pulseon/logo.png"
            alt=""
            width={36}
            height={36}
          />
          <span>Pulse-On</span>
        </Link>
        <div className="legal-header-actions">
          <button type="button" className="legal-back" onClick={volver}>
            Volver
          </button>
          <button type="button" className="legal-theme" onClick={toggleTheme}>
            {theme === "dark" ? "Modo claro" : "Modo oscuro"}
          </button>
        </div>
      </header>
      <main className="legal-main">{children}</main>
      <footer className="legal-footer">
        <nav aria-label="Documentos legales">
          <Link to="/terminos">Términos y condiciones</Link>
          <Link to="/privacidad">Política de privacidad</Link>
          <Link to="/eliminar-cuenta">Eliminar cuenta</Link>
        </nav>
        <p>
          Fracto SpA · <a href="mailto:contacto@fracto.cl">contacto@fracto.cl</a>
        </p>
      </footer>
    </div>
  );
}
