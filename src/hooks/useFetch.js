import { useState, useEffect, useCallback } from "react";

export function usarFetch(url) {
  const [datos, setDatos] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);

  const ejecutar = useCallback(async () => {
    if (!url) return;
    setCargando(true);
    setError(null);
    try {
      const respuesta = await fetch(url);
      if (!respuesta.ok)
        throw new Error(`Error ${respuesta.status}: ${respuesta.statusText}`);
      const json = await respuesta.json();
      setDatos(json);
    } catch (err) {
      if (err.name === "TypeError") {
        setError("No se pudo conectar. Verifica tu conexión a internet.");
      } else {
        setError(err.message || "Ocurrió un error al cargar los datos.");
      }
    } finally {
      setCargando(false);
    }
  }, [url]);

  useEffect(() => {
    ejecutar();
  }, [ejecutar]);

  return { datos, cargando, error, reintentar: ejecutar };
}
