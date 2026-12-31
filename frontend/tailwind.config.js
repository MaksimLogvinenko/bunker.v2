module.exports = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {},
    colors: {
      primary: "#ff7430", // оранжевий з логотипу
      primaryHover: "#ff9159",
      violet: "#b765ff", // неон у залі
      dark: "#130a1a",
      darkLight: "#20122b",
      gray: "#38264a",
      mute: "#c3b3cf",
      red: "#c02a3a",
      black: "#000000",
      white: "#ffffff",
      current: "currentColor",
      transparent: "transparent",
    },
    fontFamily: {
      display: ["var(--font-display)", "sans-serif"],
      script: ["var(--font-script)", "cursive"],
      body: ["var(--font-body)", "sans-serif"],
    },
    // Увага: брейкпойнти працюють як max-width
    screens: {
      xl: { max: "1280px" },
      lg: { max: "1024px" },
      md: { max: "768px" },
      sm: { max: "640px" },
    },
  },
  plugins: [],
};
