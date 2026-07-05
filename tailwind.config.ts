import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      backgroundImage: {
        "aurora-radial":
          "radial-gradient(circle at 20% 15%, rgba(34,211,238,0.32), transparent 28%), radial-gradient(circle at 80% 20%, rgba(244,114,182,0.28), transparent 28%), radial-gradient(circle at 50% 85%, rgba(163,230,53,0.2), transparent 32%)",
        "neon-cyan": "linear-gradient(90deg, #22d3ee, #a78bfa)",
        "neon-coral": "linear-gradient(90deg, #fb7185, #facc15)",
        "glass-gradient":
          "linear-gradient(135deg, rgba(255,255,255,0.13), rgba(255,255,255,0.05))"
      },
      boxShadow: {
        "neon-cyan":
          "0 0 24px rgba(34, 211, 238, 0.28), 0 0 54px rgba(167, 139, 250, 0.18)",
        "neon-lime": "0 0 24px rgba(163, 230, 53, 0.22)",
        glass: "0 20px 60px rgba(0,0,0,0.28)"
      }
    }
  },
  plugins: []
};

export default config;
