import tokens from "./tailwind.design.json" with { type: "json" };

// Nike's typefaces are proprietary; DESIGN.md names Bebas Neue and Inter as substitutes.
const sans = ["Inter", "system-ui", "sans-serif"];
const fontFamily = Object.fromEntries(Object.keys(tokens.fontFamily).map((k) => [k, sans]));

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      ...tokens,
      fontFamily: {
        ...fontFamily,
        sans,
        "display-campaign": ['"Bebas Neue"', "Impact", "sans-serif"],
        display: ['"Bebas Neue"', "Impact", "sans-serif"],
      },
    },
  },
  plugins: [],
};
