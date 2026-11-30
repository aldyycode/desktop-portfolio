/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "Segoe UI", "Tahoma", "sans-serif"],
      },
      boxShadow: {
        window:
          "0 20px 50px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255,255,255,0.1)",
      },
      animation: {
        "window-open": "windowOpen 0.2s ease-out",
        "fade-in": "fadeIn 0.3s ease-out",
      },
      keyframes: {
        windowOpen: {
          "0%": {transform: "scale(0.95)", opacity: "0"},
          "100%": {transform: "scale(1)", opacity: "1"},
        },
        fadeIn: {
          "0%": {opacity: "0", transform: "translateY(10px)"},
          "100%": {opacity: "1", transform: "translateY(0)"},
        },
      },
    },
  },
  plugins: [],
};
