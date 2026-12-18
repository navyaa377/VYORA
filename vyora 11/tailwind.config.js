/** VYORA design tokens: palette comes straight from the brief. */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#F7F2EA",
        charcoal: "#282722",
        terracotta: "#C7784C",
        sand: "#D8C8B4",
      },
      fontFamily: {
        display: ['"Fraunces"', "Georgia", "serif"],
        sans: ['"DM Sans"', "system-ui", "sans-serif"],
      },
      borderRadius: { card: "1.25rem" },
      boxShadow: {
        soft: "0 8px 30px -12px rgba(40,39,34,.18)",
        lift: "0 18px 40px -14px rgba(40,39,34,.28)",
      },
    },
  },
  plugins: [],
};
