export function BarraBusqueda({ busqueda, alBuscar, filtroTipo, alCambiarTipo, filtroEstado, alCambiarEstado }) {
  return (
    <div className="flex flex-col sm:flex-row gap-3" role="search">
      <div className="relative flex-1">
        <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2" />
          <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <input
          type="search"
          placeholder="Buscar anime..."
          value={busqueda}
          onChange={(e) => alBuscar(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-fondo-card border border-fondo-borde focus:border-mal-500/50 rounded-xl text-white placeholder-slate-500 font-cuerpo text-sm outline-none transition-colors"
          aria-label="Buscar anime por nombre"
          autoComplete="off"
        />
      </div>

      <select
        value={filtroTipo}
        onChange={(e) => alCambiarTipo(e.target.value)}
        className="px-4 py-3 bg-fondo-card border border-fondo-borde focus:border-mal-500/50 rounded-xl text-white font-cuerpo text-sm outline-none transition-colors cursor-pointer"
        aria-label="Filtrar por tipo de anime"
      >
        <option value="">Todos los tipos</option>
        <option value="tv">TV</option>
        <option value="movie">Película</option>
        <option value="ova">OVA</option>
        <option value="ona">ONA</option>
        <option value="special">Especial</option>
      </select>

      <select
        value={filtroEstado}
        onChange={(e) => alCambiarEstado(e.target.value)}
        className="px-4 py-3 bg-fondo-card border border-fondo-borde focus:border-mal-500/50 rounded-xl text-white font-cuerpo text-sm outline-none transition-colors cursor-pointer"
        aria-label="Filtrar por estado del anime"
      >
        <option value="">Todos los estados</option>
        <option value="airing">En emisión</option>
        <option value="complete">Finalizado</option>
        <option value="upcoming">Próximamente</option>
      </select>
    </div>
  );
}

export function PieDePagina() {
  return (
    <footer className="border-t border-fondo-borde mt-auto py-8" role="contentinfo">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <img src="/icono.png" alt="Anime Jr logo" width="20" height="20" className="rounded-sm" />
          <span className="font-display font-bold text-slate-500">
            Anime<span className="text-slate-600">Jr</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
