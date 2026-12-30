import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card) / <alpha-value>)",
          foreground: "hsl(var(--card-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
          link: "hsl(var(--primary-link))",
          "on-tint": "hsl(var(--primary-on-tint))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        border: "hsl(var(--border))",
        ring: "hsl(var(--ring))",
        hero: "hsl(var(--hero))",
        band: "hsl(var(--band))",
        pen: { DEFAULT: "hsl(var(--pen))", light: "hsl(var(--pen-light))" },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: [
          "var(--font-grotesk)",
          "system-ui",
          "-apple-system",
          '"Segoe UI"',
          "Roboto",
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [
    plugin(({ addComponents }) => {
      addComponents({
        ".card": {
          backgroundColor: "hsl(var(--card))",
          border: "1px solid hsl(var(--border))",
          borderRadius: "var(--radius)",
        },
        ".section-icon-wrapper": {
          flexShrink: "0",
          width: "2.75rem",
          height: "2.75rem",
          borderRadius: "var(--radius)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        },
        ".icon-blue": { backgroundColor: "hsl(var(--primary) / 0.1)", color: "hsl(var(--primary-on-tint))" },
        ".btn-primary": {
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "0.5rem",
          borderRadius: "var(--radius)",
          backgroundColor: "hsl(var(--primary))",
          paddingLeft: "1rem",
          paddingRight: "1rem",
          paddingTop: "0.5rem",
          paddingBottom: "0.5rem",
          fontSize: "1rem",
          lineHeight: "1.5rem",
          fontWeight: "600",
          color: "hsl(var(--primary-foreground))",
          transition: "all .15s ease",
          textDecoration: "none",
          "&:hover": {
            opacity: "0.9",
          },
        },
      });
    }),
  ],
};

export default config;
