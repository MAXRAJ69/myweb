import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        banana: {
          DEFAULT: "#FFE135",
          400: "#FACC15",
          500: "#EAB308",
          600: "#CA8A04",
        }
      },
    },
  },
  plugins: [],
};
export default config;
