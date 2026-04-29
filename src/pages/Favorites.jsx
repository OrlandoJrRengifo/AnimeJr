import { useState } from "react";
import { Link } from "react-router-dom";
import { usarFavoritos } from "../context/FavoritesContext";
import TarjetaAnime from "../components/AnimeCard";
import ModalConfirmacion from "../components/ConfirmModal";
import { EstadoVacio } from "../components/UIStates";
import toast from "react-hot-toast";

const estiloToast = {
  background: "#0f1526",
  color: "#e2e8f0",
  border: "1px solid rgba(46,81,162,0.3)",
  borderRadius: "12px",
  fontSize: "14px",
};

export default function Favoritos() {
  const { favoritos, quitarFavorito } = usarFavoritos();
  const [modalAbierto, setModalAbierto] = useState(false);
  const [pendienteEliminar, setPendiente] = useState(null);

  const manejarBotonQuitar = (anime) => {
    setPendiente(anime);
    setModalAbierto(true);
  };

  const confirmarEliminar = () => {
    if (!pendienteEliminar) return;
    quitarFavorito(pendienteEliminar.mal_id);
    toast(`"${pendienteEliminar.title}" quitado de favoritos`, {
      icon: "💔",
      style: estiloToast,
    });
    setModalAbierto(false);
    setPendiente(null);
  };

  const cancelarEliminar = () => {
    setModalAbierto(false);
    setPendiente(null);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <section className="mb-8" aria-labelledby="titulo-favoritos">
        <nav
          className="text-xs text-slate-600 mb-3 font-cuerpo"
          aria-label="Miga de pan"
        >
          <Link to="/" className="hover:text-slate-400 transition-colors">
            Inicio
          </Link>
          <span className="mx-2 text-slate-700">›</span>
          <span className="text-slate-400">Mis Favoritos</span>
        </nav>

        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1
              id="titulo-favoritos"
              className="font-display font-bold text-4xl text-white mb-1"
            >
              Mis <span className="text-mal-400">Favoritos</span>
            </h1>
            {favoritos.length > 0 && (
              <p className="font-cuerpo text-slate-500 text-sm">
                {favoritos.length} anime{favoritos.length !== 1 ? "s" : ""}{" "}
                guardado{favoritos.length !== 1 ? "s" : ""}
              </p>
            )}
          </div>

          {favoritos.length > 0 && (
            <Link
              to="/explorar"
              className="flex items-center gap-2 px-4 py-2 border border-fondo-borde hover:border-mal-500/30 text-slate-400 hover:text-mal-400 rounded-xl text-sm font-semibold transition-all"
              aria-label="Ir a explorar más animes"
            >
              + Explorar más
            </Link>
          )}
        </div>
      </section>

      {favoritos.length === 0 && (
        <div aria-live="polite">
          <EstadoVacio
            titulo="No tienes favoritos guardados"
            mensaje="Explora animes y agrega tus favoritos con el ícono de corazón."
            etiquetaAccion="Explorar y agregar algunos"
            alAccionar={() => (window.location.href = "/explorar")}
          />
        </div>
      )}

      {favoritos.length > 0 && (
        <ul
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 list-none"
          role="list"
          aria-label="Lista de animes favoritos"
        >
          {favoritos.map((anime) => (
            <li key={anime.mal_id}>
              <TarjetaAnime
                anime={anime}
                mostrarBotonQuitar={true}
                alQuitar={manejarBotonQuitar}
              />
            </li>
          ))}
        </ul>
      )}

      <ModalConfirmacion
        estaAbierto={modalAbierto}
        titulo="¿Quitar de favoritos?"
        mensaje={
          pendienteEliminar
            ? `"${pendienteEliminar.title}" será eliminado de tus favoritos.`
            : ""
        }
        etiquetaConfirmar="Quitar"
        alConfirmar={confirmarEliminar}
        alCancelar={cancelarEliminar}
      />
    </div>
  );
}
