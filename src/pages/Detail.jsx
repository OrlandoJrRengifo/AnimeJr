import { useParams, useNavigate } from "react-router-dom";
import { usarFavoritos } from "../context/FavoritesContext";
import { usarFetch } from "../hooks/useFetch";
import { CargandoSpinner, EstadoError } from "../components/UIStates";
import toast from "react-hot-toast";

const estiloToast = {
  background: "#0f1526",
  color: "#e2e8f0",
  border: "1px solid rgba(46,81,162,0.3)",
  borderRadius: "12px",
  fontSize: "14px",
};

const estadoEspañol = {
  "Currently Airing": "En emisión",
  "Finished Airing": "Finalizado",
  "Not yet aired": "Próximamente",
};

export default function Detalle() {
  const { id } = useParams();
  const navegar = useNavigate();
  const { esFavorito, agregarFavorito, quitarFavorito } = usarFavoritos();

  const { datos, cargando, error, reintentar } = usarFetch(
    `https://api.jikan.moe/v4/anime/${id}/full`,
  );
  const anime = datos?.data;
  const esFav = anime ? esFavorito(anime.mal_id) : false;

  const alternarFavorito = () => {
    if (!anime) return;
    if (esFav) {
      quitarFavorito(anime.mal_id);
      toast(`"${anime.title}" quitado de favoritos`, {
        icon: "💔",
        style: estiloToast,
      });
    } else {
      agregarFavorito(anime);
      toast.success(`"${anime.title}" agregado a favoritos`, {
        style: estiloToast,
      });
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <nav className="mb-6" aria-label="Navegación de retorno">
        <button
          onClick={() => navegar(-1)}
          className="inline-flex items-center gap-2 text-slate-500 hover:text-mal-400 text-sm font-semibold font-cuerpo transition-colors"
          aria-label="Volver a la página anterior"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M19 12H5M12 5l-7 7 7 7"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Volver a explorar
        </button>
      </nav>

      {cargando && (
        <CargandoSpinner mensaje="Cargando información del anime..." />
      )}

      {!cargando && error && (
        <EstadoError
          mensaje="No se pudo cargar la información.\nVerifica la conexión e intenta de nuevo."
          alReintentar={reintentar}
        />
      )}

      {!cargando && !error && anime && (
        <article aria-labelledby="titulo-anime">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-shrink-0">
              <div className="w-full md:w-52 rounded-2xl overflow-hidden border border-fondo-borde shadow-2xl shadow-mal-900/30">
                <img
                  src={anime.images?.jpg?.large_image_url}
                  alt={`Portada de ${anime.title}`}
                  className="w-full aspect-[3/4] object-cover"
                />
              </div>

              <button
                onClick={alternarFavorito}
                className={`mt-4 w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold font-cuerpo text-sm transition-colors ${
                  esFav
                    ? "bg-mal-500/20 border border-mal-500/30 text-mal-400 hover:bg-red-600/20 hover:border-red-500/30 hover:text-red-400"
                    : "bg-mal-500 hover:bg-mal-400 text-white"
                }`}
                aria-label={
                  esFav
                    ? `Quitar ${anime.title} de favoritos`
                    : `Agregar ${anime.title} a favoritos`
                }
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill={esFav ? "currentColor" : "none"}
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
                {esFav ? "Quitar de favoritos" : "Agregar a favoritos"}
              </button>

              {anime.url && (
                <a
                  href={anime.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 w-full flex items-center justify-center gap-2 py-2.5 border border-fondo-borde hover:border-mal-500/30 text-slate-400 hover:text-mal-400 rounded-xl text-sm font-semibold transition-all"
                  aria-label={`Ver ${anime.title} en MyAnimeList`}
                >
                  Ver en MyAnimeList ↗
                </a>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <h1
                id="titulo-anime"
                className="font-display font-bold text-3xl sm:text-4xl text-white mb-1 leading-tight"
              >
                {anime.title}
              </h1>
              {anime.title_japanese && (
                <p className="text-slate-500 text-sm mb-4 font-cuerpo">
                  {anime.title_japanese}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-4 mb-6">
                {anime.score && (
                  <div
                    className="flex items-center gap-1.5 text-amber-400"
                    aria-label={`Puntuación: ${anime.score} de 10`}
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                    <span className="font-display font-bold text-2xl">
                      {anime.score}
                    </span>
                    <span className="text-slate-600 text-sm font-cuerpo">
                      / 10
                    </span>
                  </div>
                )}
                {anime.rank && (
                  <span className="text-slate-500 text-sm font-cuerpo">
                    Ranking #{anime.rank}
                  </span>
                )}
                {anime.members && (
                  <span className="text-slate-500 text-sm font-cuerpo">
                    {anime.members.toLocaleString()} miembros
                  </span>
                )}
              </div>

              <dl className="grid grid-cols-2 gap-x-6 gap-y-3 mb-6">
                {[
                  {
                    etiqueta: "Estado",
                    valor: estadoEspañol[anime.status] || anime.status,
                  },
                  { etiqueta: "Tipo", valor: anime.type },
                  { etiqueta: "Origen", valor: anime.source },
                  { etiqueta: "Duración", valor: anime.duration },
                  {
                    etiqueta: "Episodios",
                    valor: anime.episodes ?? "Desconocido",
                  },
                  {
                    etiqueta: "Temporada",
                    valor:
                      anime.season && anime.year
                        ? `${anime.season} ${anime.year}`
                        : anime.year || "—",
                  },
                  { etiqueta: "Estreno", valor: anime.aired?.string || "—" },
                  { etiqueta: "Clasificación", valor: anime.rating || "—" },
                ].map(
                  ({ etiqueta, valor }) =>
                    valor && (
                      <div key={etiqueta}>
                        <dt className="text-slate-600 text-xs font-cuerpo uppercase tracking-wider mb-0.5">
                          {etiqueta}
                        </dt>
                        <dd className="text-slate-300 text-sm font-semibold font-cuerpo">
                          {valor}
                        </dd>
                      </div>
                    ),
                )}
              </dl>

              {anime.genres && anime.genres.length > 0 && (
                <div className="mb-6">
                  <p className="text-slate-600 text-xs uppercase tracking-wider mb-2 font-cuerpo">
                    Géneros
                  </p>
                  <div
                    className="flex flex-wrap gap-2"
                    role="list"
                    aria-label="Géneros del anime"
                  >
                    {anime.genres.map((g) => (
                      <span
                        key={g.mal_id}
                        role="listitem"
                        className="px-3 py-1 bg-mal-500/15 border border-mal-500/25 text-mal-400 text-xs font-semibold rounded-full"
                      >
                        {g.name}
                      </span>
                    ))}
                    {anime.themes?.map((t) => (
                      <span
                        key={t.mal_id}
                        role="listitem"
                        className="px-3 py-1 bg-fondo-panel border border-fondo-borde text-slate-400 text-xs font-semibold rounded-full"
                      >
                        {t.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {anime.synopsis && (
                <div>
                  <p className="text-slate-600 text-xs uppercase tracking-wider mb-2 font-cuerpo">
                    Sinopsis
                  </p>
                  <p className="text-slate-400 text-sm leading-relaxed font-cuerpo">
                    {anime.synopsis}
                  </p>
                </div>
              )}

              {anime.studios && anime.studios.length > 0 && (
                <div className="mt-4">
                  <p className="text-slate-600 text-xs uppercase tracking-wider mb-1 font-cuerpo">
                    Estudio
                  </p>
                  <p className="text-slate-400 text-sm font-cuerpo">
                    {anime.studios.map((s) => s.name).join(", ")}
                  </p>
                </div>
              )}
            </div>
          </div>
        </article>
      )}
    </div>
  );
}
