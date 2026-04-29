import { useState } from "react";
import { NavLink } from "react-router-dom";
import { usarFavoritos } from "../context/FavoritesContext";

export default function BarraNavegacion() {
  const { favoritos } = usarFavoritos();
  const [menuAbierto, setMenuAbierto] = useState(false);

  const estiloEnlace = ({ isActive }) =>
    `relative px-1 py-2 text-sm font-semibold font-cuerpo tracking-wide transition-colors duration-200 ${
      isActive ? "text-mal-400" : "text-slate-400 hover:text-white"
    }`;

  const enlaces = [
    { hacia: "/",         etiqueta: "Inicio"    },
    { hacia: "/explorar", etiqueta: "Explorar"  },
    { hacia: "/favoritos",etiqueta: "Favoritos" },
    { hacia: "/contacto", etiqueta: "Contacto"  },
  ];

  return (
    <header className="sticky top-0 z-50 vidrio border-b border-fondo-borde" role="banner">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between" aria-label="Navegación principal">
        <NavLink to="/" className="flex items-center gap-2.5 group" aria-label="Anime Jr - Ir al inicio">
          <img src="/icono.png" alt="Anime Jr logo" width="32" height="32" className="rounded-md" />
          <span className="font-display text-xl font-bold tracking-wider">
            <span className="text-white">Anime</span>
            <span className="text-mal-400">Jr</span>
          </span>
        </NavLink>

        <ul className="hidden md:flex items-center gap-6" role="list">
          {enlaces.map(({ hacia, etiqueta }) => (
            <li key={hacia}>
              <NavLink to={hacia} className={estiloEnlace} end={hacia === "/"}>
                {({ isActive }) => (
                  <>
                    {etiqueta}
                    {etiqueta === "Favoritos" && favoritos.length > 0 && (
                      <span className="ml-1.5 inline-flex items-center justify-center w-5 h-5 text-xs font-bold rounded-full bg-mal-500 text-white" aria-label={`${favoritos.length} favoritos`}>
                        {favoritos.length}
                      </span>
                    )}
                    {isActive && (
                      <span className="absolute -bottom-0.5 left-0 right-0 h-0.5 rounded-full bg-mal-500" />
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <button
          className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
          onClick={() => setMenuAbierto(!menuAbierto)}
          aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuAbierto}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
            {menuAbierto ? (
              <>
                <line x1="4" y1="4" x2="18" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <line x1="18" y1="4" x2="4" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </>
            ) : (
              <>
                <line x1="3" y1="7"  x2="19" y2="7"  stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <line x1="3" y1="11" x2="19" y2="11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <line x1="3" y1="15" x2="19" y2="15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </>
            )}
          </svg>
        </button>
      </nav>

      {menuAbierto && (
        <div className="md:hidden vidrio border-t border-fondo-borde px-4 py-3 animate-aparecer">
          <ul className="flex flex-col gap-1" role="list">
            {enlaces.map(({ hacia, etiqueta }) => (
              <li key={hacia}>
                <NavLink
                  to={hacia}
                  end={hacia === "/"}
                  className={({ isActive }) =>
                    `block px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                      isActive ? "bg-mal-500/20 text-mal-400" : "text-slate-400 hover:bg-white/5 hover:text-white"
                    }`
                  }
                  onClick={() => setMenuAbierto(false)}
                >
                  {etiqueta}
                  {etiqueta === "Favoritos" && favoritos.length > 0 && (
                    <span className="ml-2 text-xs bg-mal-500 text-white px-1.5 py-0.5 rounded-full">
                      {favoritos.length}
                    </span>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
