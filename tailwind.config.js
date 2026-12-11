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
        // Tambahkan animasi Start Menu
        "start-menu-pop":
          "startMenuPop 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "calendar-pop":
          "calendarPop 0.22s cubic-bezier(0.16, 1, 0.3, 1) forwards",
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
        // Keyframe khusus Start Menu ala Windows 11
        startMenuPop: {
          "0%": {opacity: "0", transform: "translate(-50%, 30px) scale(0.95)"},
          "100%": {opacity: "1", transform: "translate(-50%, 0) scale(1)"},
        },
        calendarPop: {
          "0%": {opacity: "0", transform: "translateY(20px) scale(0.96)"},
          "100%": {opacity: "1", transform: "translateY(0) scale(1)"},
        },
      },
    },
  },
  plugins: [],
};
