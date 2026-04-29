import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import { ProveedorFavoritos } from "./context/FavoritesContext";
import Aplicacion from "./App";

import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <ProveedorFavoritos>
        <Aplicacion />
      </ProveedorFavoritos>
    </BrowserRouter>
  </React.StrictMode>,
);
