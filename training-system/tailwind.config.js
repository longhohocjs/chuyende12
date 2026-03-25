/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#0A3D62", // màu xanh header của trường Văn Hiến
      },
    },
  },
  plugins: [],
};
