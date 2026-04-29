import { Link } from "react-router-dom";

export default function Inicio() {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col">
      <section
        className="flex-1 flex flex-col items-center justify-center text-center px-4 py-24"
        aria-labelledby="titulo-hero"
      >
        <h1
          id="titulo-hero"
          className="font-display font-bold text-5xl sm:text-6xl md:text-7xl text-white leading-tight mb-6"
        >
          Descubre el <span className="text-mal-400">Universo</span> Anime
        </h1>

        <p className="font-cuerpo text-slate-400 text-lg sm:text-xl max-w-xl mx-auto mb-10 leading-relaxed">
          Explora miles de animes en tiempo real. Busca, filtra y guarda tus
          favoritos.
        </p>

<div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/explorar"
            // He cambiado 'border-2' por 'border' para igualar grosores
            className="flex items-center gap-2 px-8 py-4 border border-mal-500 hover:border-mal-400 bg-transparent hover:bg-mal-500/5 text-mal-500 hover:text-mal-400 font-bold font-cuerpo rounded-xl text-base transition-colors"
            aria-label="Ir a explorar animes"
          >
            Explorar ahora
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M5 12h14M12 5l7 7-7 7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>

          <Link
            to="/favoritos"
            // Este ya tenía 'border' (1px), lo mantenemos igual
            className="px-8 py-4 border border-fondo-borde hover:border-mal-500/40 hover:bg-mal-500/5 text-slate-300 hover:text-white font-semibold font-cuerpo rounded-xl text-base transition-all"
            aria-label="Ver mis favoritos guardados"
          >
            Mis favoritos
          </Link>
        </div>
      </section>
    </div>
  );
}
