/** @type {import('tailwindcss').Config} */
export default {
  // Archivos donde Tailwind busca las clases usadas
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      // Colores personalizados del tema anime
      colors: {
        space: {
          950: "#04040c",
          900: "#07070f",
          800: "#0d0d1c",
          700: "#141428",
          600: "#1c1c35",
          500: "#252545",
        },
        violet: {
          400: "#a78bfa",
          500: "#8b5cf6",
          600: "#7c3aed",
          700: "#6d28d9",
        },
        fuchsia: {
          400: "#e879f9",
          500: "#d946ef",
          600: "#c026d3",
        },
        neon: {
          cyan: "#22d3ee",
          green: "#4ade80",
          pink: "#f472b6",
        },
      },
      // Fuentes personalizadas (cargadas desde Google Fonts en index.html)
      fontFamily: {
        display: ["Rajdhani", "sans-serif"],
        body: ["Nunito", "sans-serif"],
      },
      // Animaciones personalizadas
      keyframes: {
        "fade-in": {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "scale-in": {
          from: { opacity: "0", transform: "scale(0.95)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.4s ease-out forwards",
        "scale-in": "scale-in 0.3s ease-out forwards",
        shimmer: "shimmer 2s linear infinite",
        float: "float 3s ease-in-out infinite",
      },
      backgroundImage: {
        // Degradado principal del hero
        "hero-gradient":
          "radial-gradient(ellipse at 50% 0%, rgba(124,58,237,0.25) 0%, transparent 70%), radial-gradient(ellipse at 80% 50%, rgba(236,72,153,0.15) 0%, transparent 60%)",
        // Efecto shimmer para skeletons de carga
        "shimmer-gradient":
          "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.06) 50%, transparent 100%)",
      },
    },
  },
  plugins: [],
};
