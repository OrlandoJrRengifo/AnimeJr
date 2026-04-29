import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import BarraNavegacion from "./components/Navbar";
import { PieDePagina } from "./components/SearchBar";

import Inicio from "./pages/Home";
import Explorar from "./pages/Explore";
import Detalle from "./pages/Detail";
import Favoritos from "./pages/Favorites";
import Contacto from "./pages/Contact";
import PaginaNoEncontrada from "./pages/NotFound";

export default function Aplicacion() {
  return (
    <>
      <div className="min-h-screen flex flex-col bg-fondo-base scrollbar-delgado">
        <BarraNavegacion />
        <main className="flex-1" id="contenido-principal">
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/explorar" element={<Explorar />} />
            <Route path="/detalle/:id" element={<Detalle />} />
            <Route path="/favoritos" element={<Favoritos />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path="*" element={<PaginaNoEncontrada />} />
          </Routes>
        </main>
        <PieDePagina />
      </div>

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: "#0f1526",
            color: "#e2e8f0",
            border: "1px solid rgba(46,81,162,0.3)",
            borderRadius: "12px",
            fontSize: "14px",
            fontFamily: "Nunito, sans-serif",
          },
          success: { iconTheme: { primary: "#2E51A2", secondary: "#fff" } },
          error: { iconTheme: { primary: "#ef4444", secondary: "#fff" } },
        }}
      />
    </>
  );
}
