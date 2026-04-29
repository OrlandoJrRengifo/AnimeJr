import { useState, useEffect, useRef } from "react";
import TarjetaAnime from "../components/AnimeCard";
import { BarraBusqueda } from "../components/SearchBar";
import { CargandoSpinner, EstadoError, EstadoVacio } from "../components/UIStates";

const URL_BASE = "https://api.jikan.moe/v4";

export default function Explorar() {
  const [busqueda, setBusqueda]         = useState("");
  const [busquedaRetrasada, setBusquedaRetrasada] = useState("");
  const [filtroTipo, setFiltroTipo]     = useState("");
  const [filtroEstado, setFiltroEstado] = useState("");
  const [pagina, setPagina]             = useState(1);
  const [animes, setAnimes]             = useState([]);
  const [cargando, setCargando]         = useState(false);
  const [error, setError]               = useState(null);
  const [totalPaginas, setTotalPaginas] = useState(1);
  const [totalResultados, setTotalResultados] = useState(0);

  const refAbortar = useRef(null);

  useEffect(() => {
    const temporizador = setTimeout(() => {
      setBusquedaRetrasada(busqueda);
      setPagina(1);
    }, 500);
    return () => clearTimeout(temporizador);
  }, [busqueda]);

  useEffect(() => { setPagina(1); }, [filtroTipo, filtroEstado]);

  useEffect(() => {
    if (refAbortar.current) refAbortar.current.abort();
    const controlador = new AbortController();
    refAbortar.current = controlador;

    const obtenerAnimes = async () => {
      setCargando(true);
      setError(null);

      const parametros = new URLSearchParams({ limit: "20", page: String(pagina), order_by: "score", sort: "desc", genres_exclude: "12" });
      if (busquedaRetrasada) parametros.set("q", busquedaRetrasada);
      if (filtroTipo)        parametros.set("type", filtroTipo);
      if (filtroEstado)      parametros.set("status", filtroEstado);

      const endpoint = busquedaRetrasada || filtroTipo || filtroEstado
        ? `${URL_BASE}/anime?${parametros}`
        : `${URL_BASE}/top/anime?${parametros}`;

      try {
        const respuesta = await fetch(endpoint, { signal: controlador.signal });
        if (!respuesta.ok) throw new Error(`Error ${respuesta.status}: ${respuesta.statusText}`);
        const json = await respuesta.json();
        setAnimes(json.data || []);
        setTotalPaginas(json.pagination?.last_visible_page || 1);
        setTotalResultados(json.pagination?.items?.total || json.data?.length || 0);
      } catch (err) {
        if (err.name === "AbortError") return;
        setError(err.message.includes("429")
          ? "Demasiadas peticiones. Espera unos segundos e intenta de nuevo."
          : "No se pudo cargar la información.\nVerifica la conexión e intenta de nuevo."
        );
      } finally {
        setCargando(false);
      }
    };

    obtenerAnimes();
    return () => controlador.abort();
  }, [busquedaRetrasada, filtroTipo, filtroEstado, pagina]);

  const limpiarFiltros = () => {
    setBusqueda("");
    setFiltroTipo("");
    setFiltroEstado("");
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <section className="mb-8" aria-labelledby="titulo-explorar">
        <nav className="text-xs text-slate-600 mb-3 font-cuerpo" aria-label="Miga de pan">
          <span>Inicio</span>
          <span className="mx-2 text-slate-700">›</span>
          <span className="text-slate-400">Explorar</span>
        </nav>
        <h1 id="titulo-explorar" className="font-display font-bold text-4xl text-white mb-2">
          Explorar <span className="text-mal-400">Animes</span>
        </h1>
        <p className="font-cuerpo text-slate-500 text-sm">
          Datos obtenidos en tiempo real desde la API Jikan / MyAnimeList
        </p>
      </section>

      <div className="mb-6">
        <BarraBusqueda
          busqueda={busqueda}
          alBuscar={setBusqueda}
          filtroTipo={filtroTipo}
          alCambiarTipo={setFiltroTipo}
          filtroEstado={filtroEstado}
          alCambiarEstado={setFiltroEstado}
        />
      </div>

      {!cargando && !error && animes.length > 0 && (
        <p className="text-slate-500 text-xs mb-5 font-cuerpo" aria-live="polite">
          Mostrando {animes.length} de {totalResultados.toLocaleString()} resultados
          {busquedaRetrasada && (
            <span> para <span className="text-mal-400 font-semibold">&quot;{busquedaRetrasada}&quot;</span></span>
          )}
        </p>
      )}

      {cargando && <CargandoSpinner mensaje="Cargando animes..." />}

      {!cargando && error && (
        <EstadoError mensaje={error} alReintentar={() => setError(null)} />
      )}

      {!cargando && !error && animes.length === 0 && (
        <EstadoVacio
          titulo="Sin resultados"
          mensaje={busquedaRetrasada ? `No encontramos animes para "${busquedaRetrasada}".` : "No hay animes con los filtros seleccionados."}
          etiquetaAccion="Limpiar filtros"
          alAccionar={limpiarFiltros}
        />
      )}

      {!cargando && !error && animes.length > 0 && (
        <>
          <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 list-none" role="list" aria-label="Lista de animes">
            {animes.map((anime) => (
              <li key={anime.mal_id}>
                <TarjetaAnime anime={anime} />
              </li>
            ))}
          </ul>

          {totalPaginas > 1 && (
            <nav className="flex items-center justify-center gap-2 mt-10" aria-label="Paginación">
              <button
                onClick={() => setPagina((p) => Math.max(1, p - 1))}
                disabled={pagina === 1}
                className="px-4 py-2 rounded-xl bg-fondo-card border border-fondo-borde text-slate-400 hover:text-white hover:border-mal-500/40 disabled:opacity-30 disabled:cursor-not-allowed transition-all text-sm font-semibold"
                aria-label="Página anterior"
              >
                ← Anterior
              </button>
              <span className="px-4 py-2 text-sm text-slate-400 font-cuerpo">
                Página <span className="text-mal-400 font-semibold">{pagina}</span> de <span className="text-white font-semibold">{totalPaginas}</span>
              </span>
              <button
                onClick={() => setPagina((p) => Math.min(totalPaginas, p + 1))}
                disabled={pagina === totalPaginas}
                className="px-4 py-2 rounded-xl bg-fondo-card border border-fondo-borde text-slate-400 hover:text-white hover:border-mal-500/40 disabled:opacity-30 disabled:cursor-not-allowed transition-all text-sm font-semibold"
                aria-label="Página siguiente"
              >
                Siguiente →
              </button>
            </nav>
          )}
        </>
      )}
    </div>
  );
}
