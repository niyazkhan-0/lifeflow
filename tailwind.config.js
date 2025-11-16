/** @type {import('tailwindcss').Config} */
export default {
  darkMode : "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        'xs': '400px',      // extra small screens
        '1xl': '885px',    // large monitors
        '3xl': '1920px',    // full HD or ultrawide
      },
      colors: {
        brand: {
          light: '#3B82F6',  // blue-500 (light mode)
          dark: '#1E293B',   // slate-800 (dark mode)
        },
        darktheme : {
          bg: "#150101",    // dark background
          surface: "#161b26", // surface (cards/nav)
          text: "#e5e7eb",  // text
          accent: "#ef4444", // your blood red accent
          muted: "#b89494",  // secondary text
          appbg: "#360000"
        },
      }
    },
  },
  plugins: [],
}
