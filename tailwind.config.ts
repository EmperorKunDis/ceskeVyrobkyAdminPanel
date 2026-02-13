import type { Config } from "tailwindcss";
import { heroui } from "@heroui/theme";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  darkMode: "class",
  plugins: [
    heroui({
      themes: {
        dark: {
          colors: {
            background: "#0c1229",
            foreground: "#ecedee",
            content1: "#060a1a",
            content2: "#0e1530",
            content3: "#162042",
            content4: "#1e2a54",
            default: {
              50: "#060a1a",
              100: "#0e1530",
              200: "#162042",
              300: "#1e2a54",
              400: "#4a5575",
              500: "#6e7a9a",
              600: "#949db8",
              700: "#bcc3d5",
              800: "#dee2ec",
              900: "#f0f2f7",
              DEFAULT: "#162042",
              foreground: "#ecedee",
            },
            divider: "#162042",
            focus: "#3b82f6",
          },
        },
      },
    }),
  ],
};

export default config;
