export function CargandoSpinner({ mensaje = "Cargando datos..." }) {
  return (
    <div
      className="flex flex-col items-center justify-center py-24 gap-5"
      role="status"
      aria-live="polite"
      aria-label="Cargando contenido"
    >
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-full border-2 border-mal-500/20 animate-ping" />
        <div className="absolute inset-0 rounded-full border-2 border-t-mal-500 border-r-mal-400 border-b-transparent border-l-transparent animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-3 h-3 rounded-full bg-mal-500 animate-pulse" />
        </div>
      </div>
      <p className="text-slate-400 font-cuerpo text-sm tracking-wide">
        {mensaje}
      </p>
    </div>
  );
}

export function EstadoError({
  mensaje = "No se pudo cargar la información.\nVerifica la conexión e intenta de nuevo.",
  alReintentar,
}) {
  return (
    <div
      className="flex flex-col items-center justify-center py-24 gap-5 text-center px-4"
      role="alert"
      aria-live="assertive"
    >
      <div className="w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
        <svg
          width="28"
          height="28"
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
      <p className="text-slate-300 font-cuerpo whitespace-pre-line text-sm">
        {mensaje}
      </p>
      {alReintentar && (
        <button
          onClick={alReintentar}
          className="mt-2 px-5 py-2.5 bg-mal-500 hover:bg-mal-400 text-white font-semibold rounded-xl text-sm transition-colors"
          aria-label="Reintentar cargar los datos"
        >
          Reintentar
        </button>
      )}
    </div>
  );
}

export function EstadoVacio({
  titulo = "Sin resultados",
  mensaje,
  etiquetaAccion,
  alAccionar,
}) {
  return (
    <div
      className="flex flex-col items-center justify-center py-24 gap-4 text-center px-4"
      role="status"
      aria-live="polite"
    >
      <div className="w-20 h-20 rounded-full bg-fondo-panel flex items-center justify-center">
        <svg
          width="36"
          height="36"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
            stroke="#4b5563"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div>
        <h3 className="font-display font-bold text-xl text-white mb-1">
          {titulo}
        </h3>
        {mensaje && <p className="text-slate-500 text-sm">{mensaje}</p>}
      </div>
      {etiquetaAccion && alAccionar && (
        <button
          onClick={alAccionar}
          className="mt-2 px-5 py-2.5 text-mal-400 hover:text-white border border-mal-500/30 hover:bg-mal-500/20 font-semibold rounded-xl text-sm transition-all"
          aria-label={etiquetaAccion}
        >
          {etiquetaAccion}
        </button>
      )}
    </div>
  );
}
