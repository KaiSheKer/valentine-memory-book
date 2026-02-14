import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-noto-serif-sc)"],
        handwriting: ["var(--font-ma-shan-zheng)"],
      },
      colors: {
        "film-bg": "#f5f0e8",
        "film-text": "#3d342b",
        "film-accent": "#c94a4a",
      },
    },
  },
  plugins: [],
};
export default config;
