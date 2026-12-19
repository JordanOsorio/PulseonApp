import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../contexts/ThemeContext";
import { usePageTitle } from "../hooks/usePageTitle";

type Props = {
  tituloPagina: string;
  titulo: string;
  subtitulo: string;
  children: ReactNode;
};

export default function AuthShell({
  tituloPagina,
  titulo,
  subtitulo,
  children,
}: Props) {
  const { theme, toggleTheme } = useTheme();
  usePageTitle(tituloPagina);

  return (
    <div className="auth-shell">
      <header className="auth-header">
        <Link to="/login" className="brand-lockup">
          <img src="/pulseon/logo.png" alt="" width={36} height={36} />
          <span>Pulse-On</span>
        </Link>
        <button type="button" className="btn-secondary" onClick={toggleTheme}>
          {theme === "dark" ? "Modo claro" : "Modo oscuro"}
        </button>
      </header>
      <main className="auth-main">
        <img
          src="/pulseon/logo.png"
          alt=""
          width={56}
          height={56}
          className="auth-mark"
        />
        <h1 className="text-[1.75rem] font-extrabold leading-tight tracking-tight text-ink sm:text-3xl">
          {titulo}
        </h1>
        <p className="mt-2 text-base text-muted">{subtitulo}</p>
        <div className="mt-8">{children}</div>
      </main>
    </div>
  );
}
