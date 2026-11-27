import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

const color = (token: string) => `hsl(var(--${token}) / <alpha-value>)`;
const pair = (token: string) => ({ DEFAULT: color(token), foreground: color(`${token}-foreground`) });

export default {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: "1.5rem", screens: { "2xl": "1440px" } },
    extend: {
      fontFamily: { sans: "var(--font-sans)", display: "var(--font-display)", mono: "var(--font-mono)" },
      screens: { xs: "30rem" },
      colors: {
        background: color("background"), foreground: color("foreground"), surface: color("color-surface"), border: color("border"), input: color("input"), ring: color("ring"),
        primary: pair("primary"), secondary: pair("secondary"), muted: pair("muted"), accent: pair("accent"), destructive: pair("destructive"), card: pair("card"), popover: pair("popover"),
        success: color("color-success"), warning: color("color-warning"), danger: color("color-danger"), info: color("color-info"),
        chart: { "1": color("chart-1"), "2": color("chart-2"), "3": color("chart-3"), "4": color("chart-4"), "5": color("chart-5") },
        sidebar: { DEFAULT: color("sidebar-background"), foreground: color("sidebar-foreground"), primary: color("sidebar-primary"), "primary-foreground": color("sidebar-primary-foreground"), accent: color("sidebar-accent"), "accent-foreground": color("sidebar-accent-foreground"), border: color("sidebar-border"), ring: color("sidebar-ring") },
      },
      borderRadius: {
        lg: "0.75rem", xl: "var(--radius-tile)", "2xl": "var(--radius-card)", "3xl": "var(--radius-panel)",
        field: "var(--radius-field)", tile: "var(--radius-tile)", inset: "var(--radius-inset)", card: "var(--radius-card)", panel: "var(--radius-panel)",
      },
      boxShadow: {
        lg: "0 0 0 1px hsl(var(--color-grid)), 0 24px 60px -20px hsl(var(--color-shadow))",
        tooltip: "0 0 0 1px hsl(var(--color-border)), 0 12px 28px -12px hsl(var(--color-shadow))",
      },
    },
  },
  plugins: [animate],
} satisfies Config;
