import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "deep-navy": "#0F1419",
        "secondary-bg": "#1A1E2E",
        "card-bg": "#242D3D",
        "hover-bg": "#2F3A4D",
        "accent-green": "#00D084",
        "accent-red": "#FF4444",
        "neutral-gray": "#A0A0A0",
        "text-primary": "#FFFFFF",
        "text-secondary": "#A0A0A0",
        "text-muted": "#5A6A7A",
        success: "#00D084",
        danger: "#FF4444",
        warning: "#FFA500",
        info: "#00A8E8",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        terminal: "0 10px 40px rgba(0, 0, 0, 0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
