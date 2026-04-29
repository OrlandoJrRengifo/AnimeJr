import { Link } from "react-router-dom";

export default function PaginaNoEncontrada() {
  return (
    <main
      className="min-h-[calc(100vh-8rem)] flex flex-col items-center justify-center px-4 text-center"
      aria-labelledby="titulo-404"
    >
      <span
        className="font-display font-bold text-[8rem] sm:text-[10rem] leading-none text-mal-500/20 select-none"
        aria-hidden="true"
      >
        404
      </span>

      <h1
        id="titulo-404"
        className="font-display font-bold text-3xl text-white mb-3 -mt-4"
      >
        Pagina no encontrada
      </h1>

      <p className="font-cuerpo text-slate-500 text-sm max-w-xs mb-8 leading-relaxed">
        La ruta que buscaste no existe en esta aplicación.
      </p>

      <Link
        to="/"
        className="flex items-center gap-2 px-6 py-3 bg-mal-500 hover:bg-mal-400 text-white font-bold font-cuerpo rounded-xl text-sm transition-colors"
        aria-label="Volver a la página de inicio"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        Volver al Inicio
      </Link>
    </main>
  );
}
