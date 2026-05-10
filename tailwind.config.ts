import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./lib/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#020604",
        obsidian: "#06100b",
        emeraldSoft: "#8effb7",
        emeraldHot: "#28e779",
        tealSoft: "#70f4e5"
      },
      boxShadow: {
        glow: "0 0 80px rgba(40, 231, 121, 0.18)",
        card: "0 28px 90px rgba(0, 0, 0, 0.38)"
      }
    }
  },
  plugins: []
};

export default config;
