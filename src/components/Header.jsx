import { useContext, useEffect, useState } from "react";
import { UserContext } from "../context/UserContext";

export default function Header() {
  const { user, logout } = useContext(UserContext);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const btn = document.querySelector('.nav-toggle');
    const nav = document.querySelector('.nav');

    if (!btn || !nav) return;

    const handler = () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('open');
    };

    btn.addEventListener('click', handler);
    return () => btn.removeEventListener('click', handler);
  }, []);

  return (
    <header className="site-header" role="banner">
      <div className="container header-inner">

        {/* LOGO */}
        <a href="/" className="logo" aria-label="Ir al inicio">
          <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true" className="logo-mark">
            <path d="M3 12l7-9 2 4 9-3-7 9-2-4-9 3z" />
          </svg>
          <span>
            TuWebYa {user?.role === "ADMIN" && " — Admin"}
          </span>
        </a>

        {/* NAV */}
        <nav className="nav" aria-label="Navegación principal">

          {/* MODO PÚBLICO */}
          {!user && (
            <>
              <a href="#inicio">Inicio</a>
              <a href="#servicios">Servicios</a>
              <a href="#precios">Precios</a>
              <a href="#contacto">Contacto</a>
              <a href="/register" className="btn btn-primary">Registrarse</a>
              <a href="/login" className="btn btn-outline">Iniciar sesión</a>
            </>
          )}

          {/* MODO PRIVADO */}
          {user && user.role !== "ADMIN" && (
            <>
              <a href="/dashboard">Inicio</a>
              <a href="/servicios">Servicios</a>
              <a href="/precios">Precios</a>

              <div className="user-menu">
                <button
                  className="user-menu-btn"
                  onClick={() => setMenuOpen(!menuOpen)}
                >
                  <svg className="user-icon" viewBox="0 0 24 24">
                    <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v1.2h19.2v-1.2c0-3.2-6.4-4.8-9.6-4.8z"/>
                  </svg>
                  <span className="user-name">{user.name}</span>
                  <span className="user-arrow">▼</span>
                </button>

                {menuOpen && (
                  <div className="user-dropdown">
                    <a href="/mi-cuenta">Mi cuenta</a>
                    <a href="/mis-servicios">Mis servicios</a>
                    <a href="/mi-formulario">Mi formulario</a>
                    <button onClick={logout} className="logout-btn">
                      Cerrar sesión
                    </button>
                  </div>
                )}
              </div>
            </>
          )}

          {/* MODO ADMIN → NO MOSTRAR MENÚ DE USUARIO */}
          {user && user.role === "ADMIN" && (
            <>
              <a href="/dashboard">Panel Admin</a>
              <button onClick={logout} className="btn btn-outline">Cerrar sesión</button>
            </>
          )}
        </nav>

        <button className="nav-toggle" aria-label="Abrir menú" aria-expanded="false">☰</button>
      </div>
    </header>
  );
}