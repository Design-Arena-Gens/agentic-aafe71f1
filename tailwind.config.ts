import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-sora)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"]
      },
      colors: {
        primary: {
          DEFAULT: "#3949AB",
          foreground: "#FFFFFF"
        },
        secondary: {
          DEFAULT: "#F9A826",
          foreground: "#1F2937"
        }
      }
    }
  },
  plugins: []
};

export default config;
