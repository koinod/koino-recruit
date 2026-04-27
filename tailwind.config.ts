import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        base: "#0a0e14",
        card: "#131820",
        ink: "#e6e8eb",
        muted: "#8a93a0",
        gold: {
          DEFAULT: "#f59e0b",
          soft: "#ffb84d",
        },
        accent: "#3b82f6",
        ok: "#22c55e",
        warn: "#f59e0b",
        bad: "#ef4444",
        line: "#1f2630",
      },
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Inter", "Helvetica", "Arial", "sans-serif"],
        display: ["ui-sans-serif", "system-ui", "Inter", "Helvetica", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
