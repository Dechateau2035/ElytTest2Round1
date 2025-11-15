/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./public/index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pageBg: "#f3f3f7",
        cardBg: "#ffffff",
        borderSoft: "#e5e5ea",
        textMain: "#535353",
        checkboxBlue: "#2d7af9",
        checkboxBlueHover: "#1e63cf",
        buttonYellow: "#ffc928",
        buttonYellowHover: "#f8bf24",
        buttonYellowActive: "#e6aa12",
      },
      boxShadow: {
        card: "0 18px 40px rgba(0,0,0,0.08)",
        soft: "0 1px 2px rgba(0,0,0,0.08)",
      },
      borderRadius: {
        card: "16px",
        button: "6px",
        checkbox: "6px",
      },
    },
  },
  plugins: [],
};