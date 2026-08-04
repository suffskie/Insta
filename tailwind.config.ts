import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0a0a0c",
        paper: "#ffffff",
        blue: {
          glow: "#c084fc",
          deep: "#581c87",
          soft: "#f0abfc",
        },
      },
      fontFamily: {
        poppins: ["var(--font-poppins)", "sans-serif"],
      },
      borderRadius: {
        iphone: "2.5rem",
        "iphone-sm": "1.5rem",
      },
      boxShadow: {
        glow: "0 0 60px -15px rgba(192, 132, 252, 0.5)",
        card: "0 20px 60px -20px rgba(0,0,0,0.6)",
      },
      backgroundImage: {
        "grad-main":
          "radial-gradient(circle at 20% 0%, rgba(192,132,252,0.25), transparent 55%), radial-gradient(circle at 100% 100%, rgba(88,28,135,0.35), transparent 50%), linear-gradient(180deg, #050507 0%, #0a0a0f 100%)",
        "grad-card":
          "linear-gradient(160deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
