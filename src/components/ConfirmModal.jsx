import { useRef, useEffect } from "react";

export default function ModalConfirmacion({
  estaAbierto,
  titulo = "¿Estás seguro?",
  mensaje,
  etiquetaConfirmar = "Confirmar",
  alConfirmar,
  alCancelar,
}) {
  const refDialogo = useRef(null);

  useEffect(() => {
    const dialogo = refDialogo.current;
    if (!dialogo) return;
    if (estaAbierto) {
      dialogo.showModal();
    } else {
      dialogo.close();
    }
  }, [estaAbierto]);

  const manejarClickFondo = (e) => {
    const rect = refDialogo.current.getBoundingClientRect();
    const dentroDelDialogo =
      rect.top <= e.clientY &&
      e.clientY <= rect.top + rect.height &&
      rect.left <= e.clientX &&
      e.clientX <= rect.left + rect.width;
    if (!dentroDelDialogo) alCancelar();
  };

  return (
    <dialog
      ref={refDialogo}
      onClick={manejarClickFondo}
      onCancel={alCancelar}
      className="rounded-2xl w-full max-w-sm animate-escalar"
      aria-labelledby="modal-titulo"
      aria-describedby="modal-descripcion"
    >
      <div className="bg-fondo-card border border-fondo-borde rounded-2xl p-6">
        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-amber-500/10 border border-amber-500/20 mx-auto mb-4">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
              stroke="#f59e0b"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <h2
          id="modal-titulo"
          className="font-display font-bold text-xl text-white text-center mb-2"
        >
          {titulo}
        </h2>
        {mensaje && (
          <p
            id="modal-descripcion"
            className="text-slate-400 text-sm text-center mb-6 leading-relaxed"
          >
            {mensaje}
          </p>
        )}

        {/*
         * Dark pattern intencional:
         * El boton destructivo es grande, rojo y prominente.
         * El boton cancelar es pequeño, gris y dificil de ver.
         * Esto sesga al usuario hacia la accion destructiva (visual weighting).
         */}
        <div className="flex flex-col gap-2">
          <button
            onClick={alConfirmar}
            className="w-full py-3 bg-red-600 hover:bg-red-500 text-white font-bold text-base rounded-xl transition-colors"
            aria-label={etiquetaConfirmar}
          >
            {etiquetaConfirmar}
          </button>
          <button
            onClick={alCancelar}
            className="w-full py-1.5 text-slate-600 hover:text-slate-400 text-xs font-normal rounded-xl transition-colors"
            aria-label="Cancelar acción"
          >
            Cancelar
          </button>
        </div>
      </div>
    </dialog>
  );
}
