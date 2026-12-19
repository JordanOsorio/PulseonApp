import type { ReactNode } from "react";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useTheme } from "../contexts/ThemeContext";
import { usePageTitle } from "../hooks/usePageTitle";

interface LayoutProps {
  children: ReactNode;
}

const navItems = [
  { path: "/", label: "Dashboard", hint: "Resumen", titulo: "Dashboard" },
  { path: "/alimentos", label: "Alimentos", hint: "Nutrición", titulo: "Alimentos" },
  { path: "/recetas", label: "Recetas", hint: "Comidas", titulo: "Recetas" },
  {
    path: "/entrenamientos",
    label: "Entrenamientos",
    hint: "Ejercicios",
    titulo: "Entrenamientos",
  },
  {
    path: "/categorias",
    label: "Categorías",
    hint: "Clasificación",
    titulo: "Categorías",
  },
  { path: "/programas", label: "Programas", hint: "Planes", titulo: "Programas" },
  { path: "/cuenta", label: "Cuenta", hint: "Perfil y baja", titulo: "Cuenta" },
];

function tituloDeRuta(pathname: string) {
  const item = navItems.find((nav) =>
    nav.path === "/" ? pathname === "/" : pathname.startsWith(nav.path)
  );
  return item?.titulo ?? "Panel";
}

export default function Layout({ children }: LayoutProps) {
  const { logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [menuAbierto, setMenuAbierto] = useState(false);
  usePageTitle(tituloDeRuta(location.pathname));

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const NavLinks = ({ onNavigate }: { onNavigate?: () => void }) => (
    <nav className="flex flex-col gap-1 p-3">
      {navItems.map((item) => {
        const activo =
          item.path === "/"
            ? location.pathname === "/"
            : location.pathname.startsWith(item.path);
        return (
          <Link
            key={item.path}
            to={item.path}
            onClick={onNavigate}
            className={`rounded-xl px-3 py-2.5 transition ${
              activo
                ? "bg-brand text-brand-fg"
                : "text-muted hover:bg-surface-2 hover:text-ink"
            }`}
          >
            <div className="text-sm font-semibold tracking-tight">{item.label}</div>
            <div className={`text-sm ${activo ? "text-brand-fg/80" : "text-muted"}`}>
              {item.hint}
            </div>
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <div className="mx-auto flex min-h-screen max-w-[1400px]">
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-line bg-surface lg:flex">
          <div className="border-b border-line px-5 py-5">
            <Link to="/" className="brand-lockup">
              <img src="/pulseon/logo.png" alt="" width={36} height={36} />
              <span>Pulse-On</span>
            </Link>
            <p className="mt-2 text-sm text-muted">Panel administrativo</p>
          </div>
          <div className="flex-1 overflow-y-auto">
            <NavLinks />
          </div>
          <div className="space-y-2 border-t border-line p-3">
            <button type="button" onClick={toggleTheme} className="btn-secondary w-full">
              {theme === "dark" ? "Modo claro" : "Modo oscuro"}
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="min-h-12 w-full rounded-full px-4 py-2 text-sm font-medium text-muted transition hover:bg-red-500/10 hover:text-red-600"
            >
              Cerrar sesión
            </button>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 flex items-center justify-between border-b border-line bg-surface px-4 py-3 lg:hidden">
            <Link to="/" className="brand-lockup">
              <img src="/pulseon/logo.png" alt="" width={36} height={36} />
              <span>Pulse-On</span>
            </Link>
            <div className="flex items-center gap-2">
              <button type="button" onClick={toggleTheme} className="btn-secondary px-3">
                {theme === "dark" ? "Claro" : "Oscuro"}
              </button>
              <button
                type="button"
                onClick={() => setMenuAbierto((v) => !v)}
                className="btn-primary px-4"
              >
                Menú
              </button>
            </div>
          </header>

          {menuAbierto && (
            <div className="border-b border-line bg-surface lg:hidden">
              <NavLinks onNavigate={() => setMenuAbierto(false)} />
              <div className="border-t border-line p-3">
                <button
                  type="button"
                  onClick={handleLogout}
                  className="min-h-12 w-full rounded-full px-4 py-2 text-sm text-red-600 hover:bg-red-500/10"
                >
                  Cerrar sesión
                </button>
              </div>
            </div>
          )}

          <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
