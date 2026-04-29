import { createContext, useContext, useState, useEffect } from "react";

const ContextoFavoritos = createContext(null);

export function ProveedorFavoritos({ children }) {
  const [favoritos, setFavoritos] = useState(() => {
    try {
      const guardados = localStorage.getItem("animejr-favoritos");
      return guardados ? JSON.parse(guardados) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("animejr-favoritos", JSON.stringify(favoritos));
  }, [favoritos]);

  const agregarFavorito = (anime) => {
    setFavoritos((prev) => {
      if (prev.some((fav) => fav.mal_id === anime.mal_id)) return prev;
      return [...prev, anime];
    });
  };

  const quitarFavorito = (malId) => {
    setFavoritos((prev) => prev.filter((fav) => fav.mal_id !== malId));
  };

  const esFavorito = (malId) => favoritos.some((fav) => fav.mal_id === malId);

  const alternarFavorito = (anime) => {
    if (esFavorito(anime.mal_id)) {
      quitarFavorito(anime.mal_id);
    } else {
      agregarFavorito(anime);
    }
  };

  return (
    <ContextoFavoritos.Provider
      value={{
        favoritos,
        agregarFavorito,
        quitarFavorito,
        esFavorito,
        alternarFavorito,
      }}
    >
      {children}
    </ContextoFavoritos.Provider>
  );
}

export function usarFavoritos() {
  const ctx = useContext(ContextoFavoritos);
  if (!ctx)
    throw new Error("usarFavoritos debe usarse dentro de ProveedorFavoritos");
  return ctx;
}
