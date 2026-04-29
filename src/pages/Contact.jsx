import { useState } from "react";
import { Link } from "react-router-dom";
import ModalConfirmacion from "../components/ConfirmModal";
import toast from "react-hot-toast";

const claseInput =
  "w-full px-4 py-3 bg-fondo-card border rounded-xl font-cuerpo text-sm text-white placeholder-slate-600 outline-none transition-all duration-200";
const bordeNormal = "border-fondo-borde focus:border-mal-500/50";
const bordeError = "border-red-500/40 focus:border-red-500/60";
const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contacto() {
  const [formulario, setFormulario] = useState({
    nombre: "",
    email: "",
    mensaje: "",
  });
  const [tocado, setTocado] = useState({
    nombre: false,
    email: false,
    mensaje: false,
  });
  const [modalAbierto, setModalAbierto] = useState(false);

  const errores = {
    nombre:
      formulario.nombre.trim().length < 2
        ? "El nombre debe tener al menos 2 caracteres."
        : null,
    email: !regexEmail.test(formulario.email)
      ? "Ingresa un correo válido (ej: correo@modelo.com)"
      : null,
    mensaje:
      formulario.mensaje.trim().length < 10
        ? `El mensaje debe tener al menos 10 caracteres. (${formulario.mensaje.trim().length}/10)`
        : null,
  };
  const formularioValido =
    !errores.nombre && !errores.email && !errores.mensaje;

  const alCambiar = (campo) => (e) => {
    setFormulario((prev) => ({ ...prev, [campo]: e.target.value }));
  };

  const alPerderFoco = (campo) => () => {
    setTocado((prev) => ({ ...prev, [campo]: true }));
  };

  const alClickEnviar = () => {
    setTocado({ nombre: true, email: true, mensaje: true });
    if (formularioValido) setModalAbierto(true);
  };

  const confirmarEnvio = () => {
    setModalAbierto(false);
    toast.success("¡Mensaje enviado correctamente!", {
      duration: 5000,
      style: {
        background: "#0f1526",
        color: "#e2e8f0",
        border: "1px solid rgba(74,222,128,0.2)",
        borderRadius: "12px",
        fontSize: "14px",
      },
    });
    setFormulario({ nombre: "", email: "", mensaje: "" });
    setTocado({ nombre: false, email: false, mensaje: false });
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
      <section className="mb-8" aria-labelledby="titulo-contacto">
        <nav
          className="text-xs text-slate-600 mb-3 font-cuerpo"
          aria-label="Miga de pan"
        >
          <Link to="/" className="hover:text-slate-400 transition-colors">
            Inicio
          </Link>
          <span className="mx-2 text-slate-700">›</span>
          <span className="text-slate-400">Contacto</span>
        </nav>
        <h1
          id="titulo-contacto"
          className="font-display font-bold text-4xl text-white mb-2"
        >
          Contacto
        </h1>
        <p className="font-cuerpo text-slate-500 text-sm">
          ¿Tienes una pregunta o sugerencia? Déjanos un mensaje.
        </p>
      </section>

      <div className="bg-fondo-card rounded-2xl border border-fondo-borde p-6 sm:p-8">
        <div className="space-y-5">
          <div>
            <label
              htmlFor="nombre"
              className="block text-sm font-semibold text-slate-300 mb-1.5 font-cuerpo"
            >
              Nombre{" "}
              <span className="text-red-400" aria-label="requerido">
                *
              </span>
            </label>
            <input
              id="nombre"
              type="text"
              placeholder="Tu nombre"
              value={formulario.nombre}
              onChange={alCambiar("nombre")}
              onBlur={alPerderFoco("nombre")}
              className={`${claseInput} ${tocado.nombre && errores.nombre ? bordeError : bordeNormal}`}
              aria-required="true"
              aria-describedby={
                tocado.nombre && errores.nombre ? "error-nombre" : undefined
              }
              aria-invalid={tocado.nombre && !!errores.nombre}
              autoComplete="name"
            />
            {tocado.nombre && errores.nombre && (
              <p
                id="error-nombre"
                className="mt-1.5 text-xs text-red-400 font-cuerpo"
                role="alert"
              >
                {errores.nombre}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-semibold text-slate-300 mb-1.5 font-cuerpo"
            >
              Email{" "}
              <span className="text-red-400" aria-label="requerido">
                *
              </span>
            </label>
            <input
              id="email"
              type="email"
              placeholder="correo@modelo.com"
              value={formulario.email}
              onChange={alCambiar("email")}
              onBlur={alPerderFoco("email")}
              className={`${claseInput} ${tocado.email && errores.email ? bordeError : bordeNormal}`}
              aria-required="true"
              aria-describedby={
                tocado.email && errores.email ? "error-email" : undefined
              }
              aria-invalid={tocado.email && !!errores.email}
              autoComplete="email"
            />
            {tocado.email && errores.email && (
              <p
                id="error-email"
                className="mt-1.5 text-xs text-red-400 font-cuerpo"
                role="alert"
              >
                {errores.email}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="mensaje"
              className="block text-sm font-semibold text-slate-300 mb-1.5 font-cuerpo"
            >
              Mensaje{" "}
              <span className="text-red-400" aria-label="requerido">
                *
              </span>
            </label>
            <textarea
              id="mensaje"
              placeholder="Escribe tu mensaje aquí..."
              rows={5}
              value={formulario.mensaje}
              onChange={alCambiar("mensaje")}
              onBlur={alPerderFoco("mensaje")}
              className={`${claseInput} resize-none scrollbar-delgado ${tocado.mensaje && errores.mensaje ? bordeError : bordeNormal}`}
              aria-required="true"
              aria-describedby={
                tocado.mensaje && errores.mensaje ? "error-mensaje" : undefined
              }
              aria-invalid={tocado.mensaje && !!errores.mensaje}
            />
            {tocado.mensaje && errores.mensaje && (
              <p
                id="error-mensaje"
                className="mt-1.5 text-xs text-red-400 font-cuerpo"
                role="alert"
              >
                {errores.mensaje}
              </p>
            )}
          </div>

          <button
            onClick={alClickEnviar}
            disabled={!formularioValido}
            className={`w-full py-3.5 rounded-xl font-bold font-cuerpo text-sm transition-colors ${
              formularioValido
                ? "bg-mal-500 hover:bg-mal-400 text-white cursor-pointer"
                : "bg-fondo-panel border border-fondo-borde text-slate-600 cursor-not-allowed"
            }`}
            aria-disabled={!formularioValido}
            aria-label={
              formularioValido
                ? "Enviar mensaje"
                : "Completa el formulario para enviar"
            }
          >
            Enviar mensaje
          </button>
        </div>
      </div>

      <ModalConfirmacion
        estaAbierto={modalAbierto}
        titulo="¿Enviar mensaje?"
        mensaje={`Se enviará un mensaje de "${formulario.nombre}" desde ${formulario.email}.`}
        etiquetaConfirmar="Enviar mensaje"
        alConfirmar={confirmarEnvio}
        alCancelar={() => setModalAbierto(false)}
      />
    </div>
  );
}
