import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "brand-dark-green": "#1B3E25",
        "brand-cream": "#FBF3E4",
        "brand-light-green": "#B3D4B6",
        "brand-olive": "#868F6D",
      },
      fontFamily: {
        eyesome: ["Eyesome Script", "cursive"],
        cinzel: ["Cinzel", "serif"],
        chocolates: ["TT Chocolates", "sans-serif"],
      },
      backgroundImage: {
        "leaf-pattern": "url('/leaves-bg.jpg')",
      },
    },
  },
  plugins: [],
};
export default config;
