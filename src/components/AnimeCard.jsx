import { Link } from "react-router-dom";
import { usarFavoritos } from "../context/FavoritesContext";

const coloresEstado = {
  "Currently Airing": "text-green-400 bg-green-500/15 border-green-500/30",
  "Finished Airing": "text-slate-400 bg-slate-500/15 border-slate-500/30",
  "Not yet aired": "text-sky-400 bg-sky-500/15 border-sky-500/30",
};

const colorTipo = {
  TV: "bg-mal-500/20 text-mal-400",
  Movie: "bg-blue-600/20 text-blue-400",
  OVA: "bg-amber-600/20 text-amber-400",
  ONA: "bg-rose-600/20 text-rose-400",
  Special: "bg-sky-600/20 text-sky-400",
};

const estadoAnime = {
  "Currently Airing": "En emisión",
  "Finished Airing": "Finalizado",
  "Not yet aired": "Próximamente",
};

export default function TarjetaAnime({
  anime,
  mostrarBotonQuitar = false,
  alQuitar,
}) {
  const { esFavorito, alternarFavorito } = usarFavoritos();
  const esFav = esFavorito(anime.mal_id);

  const manejarFavorito = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (mostrarBotonQuitar && alQuitar) {
      alQuitar(anime);
    } else {
      alternarFavorito(anime);
    }
  };

  return (
    <article
      className="group relative bg-fondo-card rounded-2xl overflow-hidden border border-fondo-borde hover:border-mal-500/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-mal-900/30 animate-aparecer"
      aria-label={`Anime: ${anime.title}`}
    >
      <Link
        to={`/detalle/${anime.mal_id}`}
        className="block relative overflow-hidden aspect-[3/4]"
        aria-label={`Ver detalles de ${anime.title}`}
      >
        <img
          src={
            anime.images?.jpg?.large_image_url || anime.images?.jpg?.image_url
          }
          alt={`Portada de ${anime.title}`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-fondo-card via-transparent to-transparent opacity-80" />

        {anime.score && (
          <div
            className="absolute top-2 left-2 flex items-center gap-1 bg-black/60 backdrop-blur-sm text-amber-400 text-xs font-bold px-2 py-1 rounded-full"
            aria-label={`Puntuación: ${anime.score}`}
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M6 1l1.5 3 3.3.5-2.4 2.3.6 3.2L6 8.5 3 10.1l.6-3.3L1.2 4.5 4.5 4z" />
            </svg>
            {anime.score}
          </div>
        )}

        {anime.type && (
          <span
            className={`absolute top-2 right-10 text-xs font-bold px-2 py-1 rounded-full ${colorTipo[anime.type] || "bg-slate-600/20 text-slate-400"}`}
          >
            {anime.type}
          </span>
        )}
      </Link>

      <button
        onClick={manejarFavorito}
        className={`absolute top-2 right-2 p-1.5 rounded-full transition-all duration-200 ${
          esFav
            ? "bg-mal-500 text-white hover:bg-mal-600"
            : "bg-black/50 text-slate-400 hover:bg-mal-500 hover:text-white"
        }`}
        aria-label={
          esFav
            ? `Quitar ${anime.title} de favoritos`
            : `Agregar ${anime.title} a favoritos`
        }
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill={esFav ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path d="M8 13.7s-6-3.8-6-8a4 4 0 0 1 6-3.5A4 4 0 0 1 14 5.7c0 4.2-6 8-6 8z" />
        </svg>
      </button>

      <div className="p-3">
        <h3 className="font-display font-bold text-base text-white leading-tight line-clamp-2 mb-2">
          {anime.title}
        </h3>

        <div className="flex flex-wrap items-center gap-1.5 mb-2">
          {anime.status && (
            <span
              className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${coloresEstado[anime.status] || "text-slate-400 bg-slate-500/15 border-slate-500/30"}`}
            >
              {estadoAnime[anime.status] || anime.status}
            </span>
          )}
          {anime.episodes && (
            <span className="text-xs text-slate-500">
              {anime.episodes} eps.
            </span>
          )}
        </div>

        {anime.genres && anime.genres.length > 0 && (
          <div
            className="flex flex-wrap gap-1"
            role="list"
            aria-label="Géneros"
          >
            {anime.genres.slice(0, 2).map((genero) => (
              <span
                key={genero.mal_id}
                role="listitem"
                className="text-xs text-slate-500 bg-fondo-panel px-2 py-0.5 rounded-full"
              >
                {genero.name}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
